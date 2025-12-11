// Nano Banana Pro API 封装类
class NanoBananaAPI {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.baseUrl = 'https://api.kie.ai/api/v1/jobs';
        this.taskTimeout = 600000; // 10分钟超时
        this.pollInterval = 3000; // 3秒轮询间隔
        this.maxRetries = 3; // 最大重试次数
    }

    // 设置 API 密钥
    setApiKey(apiKey) {
        this.apiKey = apiKey;
    }

    // 获取请求头
    getHeaders() {
        return {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.apiKey}`
        };
    }

    // 创建生成任务
    async createTask(prompt, options = {}) {
        const requestData = {
            model: 'nano-banana-pro',
            input: {
                prompt: prompt,
                image_input: [],
                aspect_ratio: options.aspectRatio || '3:4',
                resolution: options.resolution || '1K',
                output_format: options.outputFormat || 'png'
            },
            callBackUrl: options.callbackUrl || null
        };

        try {
            const response = await fetch(`${this.baseUrl}/createTask`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify(requestData)
            });

            const data = await response.json();

            if (data.code === 200) {
                return {
                    success: true,
                    taskId: data.data.taskId
                };
            } else {
                throw new Error(data.msg || '创建任务失败');
            }
        } catch (error) {
            console.error('创建任务错误:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    // 查询任务状态
    async queryTaskStatus(taskId) {
        try {
            const response = await fetch(`${this.baseUrl}/recordInfo?taskId=${taskId}`, {
                method: 'GET',
                headers: this.getHeaders()
            });

            const data = await response.json();

            if (data.code === 200) {
                return {
                    success: true,
                    taskId: data.data.taskId,
                    state: data.data.state,
                    resultJson: data.data.resultJson,
                    failCode: data.data.failCode,
                    failMsg: data.data.failMsg,
                    createTime: data.data.createTime,
                    completeTime: data.data.completeTime,
                    costTime: data.data.costTime
                };
            } else {
                throw new Error(data.msg || '查询任务状态失败');
            }
        } catch (error) {
            console.error('查询任务状态错误:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    // 轮询任务直到完成
    async pollTask(taskId, onProgress) {
        const startTime = Date.now();
        let pollCount = 0;
        const maxPolls = Math.floor(this.taskTimeout / this.pollInterval);

        while (pollCount < maxPolls) {
            // 检查是否超时
            if (Date.now() - startTime > this.taskTimeout) {
                throw new Error('任务生成超时，请稍后重试');
            }

            // 查询状态
            const status = await this.queryTaskStatus(taskId);

            if (!status.success) {
                throw new Error(status.error);
            }

            // 更新进度
            if (onProgress) {
                const progress = Math.min((pollCount / maxPolls) * 100, 90);
                onProgress(progress, status.state);
            }

            // 检查任务状态
            if (status.state === 'success') {
                // 解析结果
                let resultUrls = [];
                try {
                    const resultJson = JSON.parse(status.resultJson);
                    resultUrls = resultJson.resultUrls || [];
                } catch (e) {
                    console.error('解析结果JSON失败:', e);
                }

                return {
                    success: true,
                    state: 'success',
                    resultUrls: resultUrls,
                    taskId: taskId,
                    costTime: status.costTime
                };
            }

            if (status.state === 'fail') {
                throw new Error(status.failMsg || '任务生成失败');
            }

            // 等待下次轮询
            await this.sleep(this.pollInterval);
            pollCount++;
        }

        throw new Error('任务生成超时，请稍后重试');
    }

    // 生成图片（完整流程）
    async generateImage(prompt, options = {}, onProgress) {
        // 验证 API 密钥
        if (!this.apiKey) {
            throw new Error('请先设置 API 密钥');
        }

        // 验证提示词长度
        if (prompt.length > 10000) {
            throw new Error('提示词过长，请控制在10000字符以内');
        }

        let lastError = null;

        // 重试机制
        for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
            try {
                if (onProgress) {
                    onProgress(10, '创建生成任务...');
                }

                // 创建任务
                const taskResult = await this.createTask(prompt, options);

                if (!taskResult.success) {
                    throw new Error(taskResult.error);
                }

                if (onProgress) {
                    onProgress(20, '任务创建成功，开始生成...');
                }

                // 轮询任务
                const result = await this.pollTask(
                    taskResult.taskId,
                    (progress, state) => {
                        if (onProgress) {
                            const stateMap = {
                                'waiting': '等待中',
                                'running': '生成中',
                                'success': '完成',
                                'fail': '失败'
                            };
                            onProgress(
                                Math.min(20 + (progress * 0.7), 90),
                                stateMap[state] || state
                            );
                        }
                    }
                );

                if (onProgress) {
                    onProgress(100, '生成完成！');
                }

                return result;

            } catch (error) {
                lastError = error;
                console.error(`生成失败 (尝试 ${attempt}/${this.maxRetries}):`, error);

                // 如果是最后一次尝试，抛出错误
                if (attempt === this.maxRetries) {
                    throw error;
                }

                // 等待后重试
                await this.sleep(2000 * attempt);
            }
        }

        throw lastError;
    }

    // 验证 API 密钥是否有效
    async validateApiKey() {
        if (!this.apiKey) {
            return false;
        }

        try {
            // 尝试创建一个简单的任务来验证密钥
            const result = await this.createTask('test', {
                aspectRatio: '1:1',
                resolution: '1K'
            });

            return result.success;
        } catch (error) {
            console.error('验证 API 密钥失败:', error);
            return false;
        }
    }

    // 取消任务（如果支持的话）
    async cancelTask(taskId) {
        // 注意：根据 API 文档，Nano Banana Pro 可能不支持取消任务
        // 这里仅作占位
        console.warn('取消任务功能尚未实现');
        return false;
    }

    // 获取 API 使用统计（如果支持的话）
    async getUsageStats() {
        // 注意：根据 API 文档，没有提供统计接口
        console.warn('使用统计功能尚未实现');
        return null;
    }

    // 工具函数：延迟
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // 下载图片
    async downloadImage(url, filename) {
        try {
            // 方法1：尝试直接下载（适用于同源图片）
            const link = document.createElement('a');
            link.href = url;
            link.download = filename || `newspaper_${Date.now()}.png`;
            link.target = '_blank';

            // 尝试触发下载
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            // 等待一下看看是否成功
            await new Promise(resolve => setTimeout(resolve, 500));

            return { success: true, method: 'direct' };
        } catch (error) {
            console.error('直接下载失败，尝试其他方法:', error);

            // 方法2：在新窗口打开图片，让用户手动保存
            try {
                window.open(url, '_blank');
                return {
                    success: true,
                    method: 'manual',
                    message: '图片已在新窗口打开，请右键选择"图片另存为"进行下载'
                };
            } catch (e) {
                console.error('打开新窗口也失败:', e);
                return { success: false, error: '无法下载图片' };
            }
        }
    }

    // 格式化时间
    formatTime(milliseconds) {
        if (!milliseconds) return '未知';

        const seconds = Math.floor(milliseconds / 1000);
        if (seconds < 60) {
            return `${seconds}秒`;
        }

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}分${remainingSeconds}秒`;
    }

    // 获取支持的参数
    getSupportedOptions() {
        return {
            aspectRatio: ['1:1', '2:3', '3:2', '3:4', '4:3', '4:5', '5:4', '9:16', '16:9', '21:9', 'auto'],
            resolution: ['1K', '2K', '4K'],
            outputFormat: ['png', 'jpg']
        };
    }
}