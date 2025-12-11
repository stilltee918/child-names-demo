// 下载辅助工具
class DownloadHelper {
    // 下载图片的主方法
    static async downloadImage(url, filename) {
        console.log('开始下载图片:', url);

        // 方法1：直接创建下载链接
        const directResult = await this.tryDirectDownload(url, filename);
        if (directResult.success) {
            console.log('直接下载成功');
            return directResult;
        }

        console.log('直接下载失败，尝试方法2');

        // 方法2：使用 fetch + blob
        const fetchResult = await this.tryFetchDownload(url, filename);
        if (fetchResult.success) {
            console.log('fetch 下载成功');
            return fetchResult;
        }

        console.log('fetch 下载失败，尝试方法3');

        // 方法3：在新窗口打开
        const manualResult = this.tryManualDownload(url);
        if (manualResult.success) {
            console.log('手动下载成功');
            return manualResult;
        }

        console.error('所有下载方法都失败了');
        return { success: false, error: '所有下载方法都失败了' };
    }

    // 方法1：直接下载
    static async tryDirectDownload(url, filename) {
        return new Promise((resolve) => {
            try {
                const link = document.createElement('a');
                link.href = url;
                link.download = filename || `image_${Date.now()}.png`;
                link.style.display = 'none';

                document.body.appendChild(link);

                // 监听点击事件
                link.onclick = () => {
                    setTimeout(() => {
                        document.body.removeChild(link);
                        // 等待一会看是否成功触发下载
                        setTimeout(() => {
                            resolve({ success: true, method: 'direct' });
                        }, 100);
                    }, 100);
                };

                link.click();

                // 如果点击没有触发，超时后失败
                setTimeout(() => {
                    if (document.body.contains(link)) {
                        document.body.removeChild(link);
                    }
                    resolve({ success: false, error: '直接下载超时' });
                }, 1000);
            } catch (error) {
                console.error('直接下载异常:', error);
                resolve({ success: false, error: error.message });
            }
        });
    }

    // 方法2：使用 fetch + blob
    static async tryFetchDownload(url, filename) {
        try {
            const response = await fetch(url, {
                mode: 'cors',
                credentials: 'omit'
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            const blob = await response.blob();
            const downloadUrl = URL.createObjectURL(blob);

            const link = document.createElement('a');
            link.href = downloadUrl;
            link.download = filename || `image_${Date.now()}.png`;
            link.style.display = 'none';

            document.body.appendChild(link);
            link.click();

            setTimeout(() => {
                document.body.removeChild(link);
                URL.revokeObjectURL(downloadUrl);
            }, 100);

            return { success: true, method: 'fetch' };
        } catch (error) {
            console.error('fetch 下载失败:', error);
            return { success: false, error: error.message };
        }
    }

    // 方法3：手动下载
    static tryManualDownload(url) {
        try {
            // 创建一个临时提示
            const tip = document.createElement('div');
            tip.innerHTML = `
                <div style="
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background: rgba(0, 0, 0, 0.8);
                    color: white;
                    padding: 20px;
                    border-radius: 8px;
                    z-index: 10000;
                    max-width: 300px;
                    text-align: center;
                ">
                    <p>图片将在新窗口打开</p>
                    <p style="font-size: 14px; margin-top: 10px;">
                        请右键图片选择"图片另存为"
                    </p>
                    <button onclick="this.parentElement.parentElement.remove()" style="
                        margin-top: 15px;
                        padding: 8px 16px;
                        background: #4caf50;
                        color: white;
                        border: none;
                        border-radius: 4px;
                        cursor: pointer;
                    ">知道了</button>
                </div>
            `;
            document.body.appendChild(tip);

            // 5秒后自动关闭提示
            setTimeout(() => {
                if (document.body.contains(tip)) {
                    tip.remove();
                }
            }, 5000);

            // 在新窗口打开图片
            window.open(url, '_blank', 'width=800,height=600');

            return {
                success: true,
                method: 'manual',
                message: '图片已在新窗口打开'
            };
        } catch (error) {
            console.error('手动下载失败:', error);
            return { success: false, error: error.message };
        }
    }
}

// 导出给全局使用
window.DownloadHelper = DownloadHelper;