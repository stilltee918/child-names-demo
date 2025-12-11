// 主应用逻辑
class NewspaperApp {
    constructor() {
        // 初始化各个模块
        this.vocabularyGenerator = new VocabularyGenerator();
        this.promptBuilder = new PromptBuilder();
        this.api = null;

        // 应用状态
        this.state = {
            apiKey: '',
            settings: {
                resolution: '1K',
                aspectRatio: '3:4',
                outputFormat: 'png',
                enhanceText: true
            },
            isGenerating: false,
            currentTask: null
        };

        // DOM 元素引用
        this.elements = {};

        // 初始化应用
        this.init();
    }

    // 初始化应用
    init() {
        // 加载保存的设置
        this.loadSettings();

        // 获取 DOM 元素
        this.getDOMElements();

        // 绑定事件
        this.bindEvents();

        // 初始化 API 实例
        if (this.state.apiKey) {
            this.api = new NanoBananaAPI(this.state.apiKey);
        }

        // 显示欢迎信息
        this.showToast('欢迎使用儿童识字小报生成器！', 'info');
    }

    // 获取 DOM 元素
    getDOMElements() {
        this.elements = {
            // 表单元素
            form: document.getElementById('newspaperForm'),
            themeInput: document.getElementById('theme'),
            titleInput: document.getElementById('title'),
            generateBtn: document.getElementById('generateBtn'),

            // 词汇相关
            vocabularySection: document.getElementById('vocabularySection'),
            vocabularyList: document.getElementById('vocabularyList'),

            // 进度相关
            progressSection: document.getElementById('progressSection'),
            progressFill: document.getElementById('progressFill'),
            progressText: document.getElementById('progressText'),

            // 结果相关
            resultSection: document.getElementById('resultSection'),
            resultImage: document.getElementById('resultImage'),
            downloadBtn: document.getElementById('downloadBtn'),
            regenerateBtn: document.getElementById('regenerateBtn'),

            // 设置弹窗
            settingsBtn: document.getElementById('settingsBtn'),
            settingsModal: document.getElementById('settingsModal'),
            closeSettingsBtn: document.getElementById('closeSettingsBtn'),
            apiKeyInput: document.getElementById('apiKey'),
            resolutionSelect: document.getElementById('resolution'),
            aspectRatioSelect: document.getElementById('aspectRatio'),
            outputFormatSelect: document.getElementById('outputFormat'),
            enhanceTextSelect: document.getElementById('enhanceText'),
            saveSettingsBtn: document.getElementById('saveSettingsBtn'),

            // Toast
            toast: document.getElementById('toast')
        };
    }

    // 绑定事件
    bindEvents() {
        // 表单提交
        this.elements.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleGenerate();
        });

        // 主题输入 - 实时生成词汇预览
        this.elements.themeInput.addEventListener('input', () => {
            this.handleThemeInput();
        });

        // 标题输入 - 生成建议
        this.elements.titleInput.addEventListener('focus', () => {
            this.showTitleSuggestions();
        });

        // 设置相关
        this.elements.settingsBtn.addEventListener('click', () => {
            this.openSettings();
        });

        this.elements.closeSettingsBtn.addEventListener('click', () => {
            this.closeSettings();
        });

        this.elements.saveSettingsBtn.addEventListener('click', () => {
            this.saveSettings();
        });

        // 结果相关
        this.elements.downloadBtn.addEventListener('click', () => {
            this.downloadImage();
        });

        this.elements.regenerateBtn.addEventListener('click', () => {
            this.regenerate();
        });

        // 点击弹窗外部关闭
        this.elements.settingsModal.addEventListener('click', (e) => {
            if (e.target === this.elements.settingsModal) {
                this.closeSettings();
            }
        });

        // 主题输入框自动完成
        this.setupThemeAutocomplete();
    }

    // 处理主题输入
    handleThemeInput() {
        const theme = this.elements.themeInput.value.trim();

        if (theme.length > 0) {
            // 生成词汇
            const result = this.vocabularyGenerator.generate(theme);

            // 显示词汇预览
            this.showVocabularyPreview(result.vocabulary);

            // 如果标题为空，生成建议
            if (!this.elements.titleInput.value.trim()) {
                const suggestions = this.promptBuilder.generateTitleSuggestions(theme, result.vocabulary);
                this.elements.titleInput.placeholder = `例如：${suggestions[0]}`;
            }
        } else {
            this.elements.vocabularySection.style.display = 'none';
        }
    }

    // 显示词汇预览
    showVocabularyPreview(vocabulary) {
        if (vocabulary.length === 0) return;

        // 清空现有词汇
        this.elements.vocabularyList.innerHTML = '';

        // 添加词汇项
        vocabulary.forEach(item => {
            const vocabItem = document.createElement('div');
            vocabItem.className = 'vocabulary-item';
            vocabItem.innerHTML = `
                <span class="english">${item.english}</span>
                <span class="chinese">${item.chinese}</span>
            `;
            this.elements.vocabularyList.appendChild(vocabItem);
        });

        // 显示词汇区域
        this.elements.vocabularySection.style.display = 'block';
    }

    // 显示标题建议
    showTitleSuggestions() {
        const theme = this.elements.themeInput.value.trim();
        if (!theme) return;

        const result = this.vocabularyGenerator.generate(theme);
        const suggestions = this.promptBuilder.generateTitleSuggestions(theme, result.vocabulary);

        // 创建建议下拉框
        this.createTitleSuggestionsDropdown(suggestions);
    }

    // 创建标题建议下拉框
    createTitleSuggestionsDropdown(suggestions) {
        // 移除已存在的下拉框
        const existingDropdown = document.getElementById('titleSuggestions');
        if (existingDropdown) {
            existingDropdown.remove();
        }

        if (suggestions.length === 0) return;

        // 创建下拉框
        const dropdown = document.createElement('div');
        dropdown.id = 'titleSuggestions';
        dropdown.style.cssText = `
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            border: 1px solid #e0e0e0;
            border-top: none;
            border-radius: 0 0 8px 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            z-index: 100;
            max-height: 200px;
            overflow-y: auto;
        `;

        // 添加建议项
        suggestions.forEach(suggestion => {
            const item = document.createElement('div');
            item.style.cssText = `
                padding: 10px 15px;
                cursor: pointer;
                transition: background 0.2s;
            `;
            item.textContent = suggestion;
            item.addEventListener('click', () => {
                this.elements.titleInput.value = suggestion;
                dropdown.remove();
            });
            item.addEventListener('mouseenter', () => {
                item.style.background = '#f5f5f5';
            });
            item.addEventListener('mouseleave', () => {
                item.style.background = 'white';
            });
            dropdown.appendChild(item);
        });

        // 定位下拉框
        const inputRect = this.elements.titleInput.getBoundingClientRect();
        dropdown.style.position = 'fixed';
        dropdown.style.top = `${inputRect.bottom}px`;
        dropdown.style.left = `${inputRect.left}px`;
        dropdown.style.right = `${window.innerWidth - inputRect.right}px`;

        document.body.appendChild(dropdown);

        // 点击外部关闭
        const closeDropdown = (e) => {
            if (!this.elements.titleInput.contains(e.target) && !dropdown.contains(e.target)) {
                dropdown.remove();
                document.removeEventListener('click', closeDropdown);
            }
        };
        setTimeout(() => {
            document.addEventListener('click', closeDropdown);
        }, 100);
    }

    // 设置主题输入框自动完成
    setupThemeAutocomplete() {
        const themes = this.vocabularyGenerator.getAvailableThemes();
        const datalist = document.createElement('datalist');
        datalist.id = 'themeSuggestions';

        themes.forEach(theme => {
            const option = document.createElement('option');
            option.value = theme;
            datalist.appendChild(option);
        });

        this.elements.themeInput.setAttribute('list', 'themeSuggestions');
        this.elements.themeInput.parentNode.appendChild(datalist);
    }

    // 处理生成请求
    async handleGenerate() {
        // 检查 API 密钥
        if (!this.state.apiKey) {
            this.showToast('请先在设置中配置 API 密钥', 'error');
            this.openSettings();
            return;
        }

        // 获取输入值
        const theme = this.elements.themeInput.value.trim();
        const title = this.elements.titleInput.value.trim();

        // 验证输入
        if (!theme || !title) {
            this.showToast('请填写主题和标题', 'error');
            return;
        }

        // 生成词汇
        const vocabResult = this.vocabularyGenerator.generate(theme);

        // 验证词汇
        const validation = this.promptBuilder.validateInput(theme, title, vocabResult.vocabulary);
        if (!validation.isValid) {
            this.showToast(validation.errors.join('，'), 'error');
            return;
        }

        // 构建提示词
        const prompt = this.promptBuilder.buildPrompt(theme, title, vocabResult.vocabulary, this.state.settings.enhanceText);

        // 开始生成
        await this.startGeneration(prompt, theme, title);
    }

    // 开始生成
    async startGeneration(prompt, theme, title) {
        try {
            // 更新状态
            this.state.isGenerating = true;
            this.updateUIState('generating');

            // 隐藏之前的结果
            this.elements.resultSection.style.display = 'none';

            // 显示进度
            this.elements.progressSection.style.display = 'block';
            this.elements.progressFill.style.width = '0%';

            // 调用 API 生成
            const result = await this.api.generateImage(
                prompt,
                {
                    resolution: this.state.settings.resolution,
                    aspectRatio: this.state.settings.aspectRatio,
                    outputFormat: this.state.settings.outputFormat
                },
                (progress, state) => {
                    this.updateProgress(progress, state);
                }
            );

            // 显示结果
            this.showResult(result, theme, title);

        } catch (error) {
            console.error('生成失败:', error);
            this.showToast(`生成失败：${error.message}`, 'error');
        } finally {
            // 更新状态
            this.state.isGenerating = false;
            this.updateUIState('ready');
            this.elements.progressSection.style.display = 'none';
        }
    }

    // 更新进度
    updateProgress(progress, state) {
        this.elements.progressFill.style.width = `${progress}%`;
        this.elements.progressText.textContent = `${state} (${Math.round(progress)}%)`;
    }

    // 显示结果
    showResult(result, theme, title) {
        if (result.resultUrls && result.resultUrls.length > 0) {
            // 显示图片
            this.elements.resultImage.src = result.resultUrls[0];
            this.elements.resultImage.alt = `儿童识字小报：${title}`;

            // 保存当前任务信息
            this.state.currentTask = {
                url: result.resultUrls[0],
                theme: theme,
                title: title,
                costTime: this.api.formatTime(result.costTime)
            };

            // 显示结果区域
            this.elements.resultSection.style.display = 'block';

            // 滚动到结果区域
            this.elements.resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

            // 显示成功提示
            this.showToast(`生成成功！用时 ${this.state.currentTask.costTime}`, 'success');
        } else {
            throw new Error('生成结果为空');
        }
    }

    // 下载图片
    async downloadImage() {
        if (!this.state.currentTask) return;

        const filename = `${this.state.currentTask.title}_${Date.now()}.${this.state.settings.outputFormat}`;
        const result = await DownloadHelper.downloadImage(this.state.currentTask.url, filename);

        if (result.success) {
            if (result.method === 'manual') {
                this.showToast('图片已在新窗口打开，请右键另存为', 'info');
            } else {
                this.showToast('下载成功！', 'success');
            }
        } else {
            // 如果自动下载失败，尝试手动方法
            const manualResult = DownloadHelper.tryManualDownload(this.state.currentTask.url);
            if (manualResult.success) {
                this.showToast('自动下载失败，已在新窗口打开图片', 'info');
            } else {
                this.showToast('下载失败，请尝试右键图片另存为', 'error');
            }
        }
    }

    // 重新生成
    regenerate() {
        if (!this.state.currentTask) return;

        // 重新填写表单并生成
        this.elements.themeInput.value = this.state.currentTask.theme;
        this.elements.titleInput.value = this.state.currentTask.title;

        // 触发生成
        this.handleGenerate();
    }

    // 更新 UI 状态
    updateUIState(state) {
        const { generateBtn } = this.elements;

        switch (state) {
            case 'generating':
                generateBtn.disabled = true;
                generateBtn.querySelector('.text').style.display = 'none';
                generateBtn.querySelector('.loading').style.display = 'inline-block';
                break;
            case 'ready':
                generateBtn.disabled = false;
                generateBtn.querySelector('.text').style.display = 'inline-block';
                generateBtn.querySelector('.loading').style.display = 'none';
                break;
        }
    }

    // 打开设置
    openSettings() {
        // 加载当前设置到表单
        this.elements.apiKeyInput.value = this.state.apiKey;
        this.elements.resolutionSelect.value = this.state.settings.resolution;
        this.elements.aspectRatioSelect.value = this.state.settings.aspectRatio;
        this.elements.outputFormatSelect.value = this.state.settings.outputFormat;
        this.elements.enhanceTextSelect.value = this.state.settings.enhanceText ? 'true' : 'false';

        // 显示弹窗
        this.elements.settingsModal.style.display = 'flex';
    }

    // 关闭设置
    closeSettings() {
        this.elements.settingsModal.style.display = 'none';
    }

    // 保存设置
    async saveSettings() {
        const apiKey = this.elements.apiKeyInput.value.trim();

        // 验证 API 密钥格式
        if (apiKey && apiKey.length < 10) {
            this.showToast('API 密钥格式不正确，请检查是否完整', 'error');
            return;
        }

        // 保存设置
        this.state.apiKey = apiKey;
        this.state.settings = {
            resolution: this.elements.resolutionSelect.value,
            aspectRatio: this.elements.aspectRatioSelect.value,
            outputFormat: this.elements.outputFormatSelect.value,
            enhanceText: this.elements.enhanceTextSelect.value === 'true'
        };

        // 更新 API 实例
        if (apiKey) {
            this.api = new NanoBananaAPI(apiKey);

            // 验证 API 密钥
            const isValid = await this.api.validateApiKey();
            if (isValid) {
                this.showToast('设置保存成功！', 'success');
            } else {
                this.showToast('API 密钥验证失败，请检查是否正确', 'error');
            }
        } else {
            this.api = null;
            this.showToast('设置已保存，请配置 API 密钥以使用生成功能', 'info');
        }

        // 保存到本地存储
        this.saveToLocalStorage();

        // 关闭弹窗
        this.closeSettings();
    }

    // 加载设置
    loadSettings() {
        const saved = localStorage.getItem('newspaperApp_settings');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                this.state.apiKey = data.apiKey || '';
                this.state.settings = { ...this.state.settings, ...data.settings };
            } catch (e) {
                console.error('加载设置失败:', e);
            }
        }
    }

    // 保存到本地存储
    saveToLocalStorage() {
        const data = {
            apiKey: this.state.apiKey,
            settings: this.state.settings
        };
        localStorage.setItem('newspaperApp_settings', JSON.stringify(data));
    }

    // 显示 Toast 提示
    showToast(message, type = 'info') {
        const toast = this.elements.toast;
        toast.textContent = message;
        toast.className = `toast ${type}`;

        // 显示
        setTimeout(() => {
            toast.classList.add('show');
        }, 100);

        // 自动隐藏
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// 当 DOM 加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
    new NewspaperApp();
});