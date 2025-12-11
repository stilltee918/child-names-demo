// 提示词构建器 - 根据主题、标题和词汇构建完整的AI绘图提示词
class PromptBuilder {
    constructor() {
        // 提示词模板
        this.template = `请生成一张儿童识字小报《{{主题}}》，竖版 A4，学习小报版式，适合 6-10 岁孩子认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《{{标题}}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、使用 Noto Sans SC 字体（Google 字体），彩色描边。标题文字必须笔画清晰、工整规范，便于儿童识读。
* **装饰**：周围添加与 {{主题}} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「{{主题}}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 {{主题}} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 {{主题}} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

{{词汇清单}}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行英文，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **字体要求**：中文必须使用 Noto Sans SC 字体（思源黑体 CJK），确保笔画清晰、工整、无扭曲。汉字必须使用简体中文，确保每个字的笔画完整、结构正确。Noto Sans SC 是 Adobe 和 Google 联合开发的专业中文字体，特别适合屏幕显示。
* **文字清晰度**：中文标签文字必须高度清晰，无模糊、无变形、无连笔。每个汉字都要独立可辨，适合儿童学习识字。使用矢量渲染确保任何尺寸下都清晰。
* **排版**：标签靠近对应的物体，不遮挡主体。
* **特别注意**：避免使用艺术化或手写风格的汉字，确保教育用途的清晰度和规范性。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.
* **文字渲染要求**：所有文字（特别是中文字符）必须以矢量图形方式渲染，确保在任何分辨率下都保持清晰锐利。禁止使用抗锯齿过度导致模糊的字体渲染方式。
* **重点强调**：教育类图片，文字清晰度是首要要求，所有汉字必须笔画分明、结构标准、易于识别。
* **字体规范**：统一使用 Noto Sans SC 字体，这是一款专业的开源中文字体，具有良好的屏幕渲染效果，能够确保汉字在各种尺寸下都保持清晰。`;
    }

    // 添加一个专门的字体增强方法
    enhanceFontClarity(prompt) {
        // 在提示词开头添加字体强调
        const fontEnhancement = `【关键要求：字体规范】
- 所有中文字符必须使用 Noto Sans SC（思源黑体 SC）
- 这是一款专业级中文字体，由 Adobe 和 Google 开发
- 确保所有汉字笔画清晰、结构标准、无变形
- 避免使用任何手写体或艺术字体
- 文字必须以矢量形式渲染，保持最高清晰度

`;

        return fontEnhancement + prompt;
    }

    // 构建完整的提示词
    buildPrompt(theme, title, vocabulary, enhanceText = true) {
        // 准备词汇清单部分
        const vocabularySection = this.formatVocabularySection(vocabulary);

        // 根据是否增强文字清晰度来调整提示词
        let template = this.template;
        if (enhanceText) {
            // 增强模式下，添加额外的文字清晰度要求
            template = template.replace(
                '* **文字渲染要求**：所有文字（特别是中文字符）必须以矢量图形方式渲染，确保在任何分辨率下都保持清晰锐利。禁止使用抗锯齿过度导致模糊的字体渲染方式。',
                '* **文字渲染要求**：所有文字（特别是中文字符）必须以矢量图形方式渲染，确保在任何分辨率下都保持清晰锐利。禁止使用抗锯齿过度导致模糊的字体渲染方式。使用超高精度渲染文字，确保每个汉字的笔画都清晰可见。'
            );

            // 在开头添加强调和字体规范
            template = `【重要提醒：这是教育类图片，所有中文字符必须极其清晰规范】\n\n` + template;

            // 应用字体增强
            template = this.enhanceFontClarity(template);
        }

        // 替换模板中的占位符
        let prompt = template
            .replace(/{{主题}}/g, theme)
            .replace(/{{标题}}/g, title)
            .replace(/{{词汇清单}}/g, vocabularySection);

        return prompt;
    }

    // 格式化词汇清单部分
    formatVocabularySection(vocabulary) {
        // 将词汇分类
        const categories = this.categorizeVocabulary(vocabulary);

        let section = '';

        // 核心角色与设施
        if (categories.core.length > 0) {
            section += '**1. 核心角色与设施：**\n';
            section += categories.core.map(v => `* ${v.english} ${v.chinese}`).join('\n');
            section += '\n\n';
        }

        // 常见物品/工具
        if (categories.items.length > 0) {
            section += '**2. 常见物品/工具：**\n';
            section += categories.items.map(v => `* ${v.english} ${v.chinese}`).join('\n');
            section += '\n\n';
        }

        // 环境与装饰
        if (categories.env.length > 0) {
            section += '**3. 环境与装饰：**\n';
            section += categories.env.map(v => `* ${v.english} ${v.chinese}`).join('\n');
        }

        return section;
    }

    // 将词汇分类
    categorizeVocabulary(vocabulary) {
        const categories = {
            core: [],
            items: [],
            env: []
        };

        // 根据词汇数量智能分类
        const vocabCount = vocabulary.length;

        if (vocabCount <= 10) {
            // 如果词汇较少，简单平均分配
            const oneThird = Math.ceil(vocabCount / 3);
            categories.core = vocabulary.slice(0, oneThird);
            categories.items = vocabulary.slice(oneThird, oneThird * 2);
            categories.env = vocabulary.slice(oneThird * 2);
        } else {
            // 如果词汇较多，按比例分配
            const coreCount = Math.min(5, Math.ceil(vocabCount * 0.25));
            const itemsCount = Math.min(8, Math.ceil(vocabCount * 0.45));

            // 取前面核心词汇
            categories.core = vocabulary.slice(0, coreCount);
            categories.items = vocabulary.slice(coreCount, coreCount + itemsCount);
            categories.env = vocabulary.slice(coreCount + itemsCount, coreCount + itemsCount + 5);
        }

        return categories;
    }

    // 生成提示词预览（简化版，用于展示给用户）
    generatePreview(theme, title, vocabulary) {
        return `主题：${theme}
标题：${title}
词汇数量：${vocabulary.length} 个

核心词汇：
${vocabulary.slice(0, 5).map(v => `• ${v.english} - ${v.chinese}`).join('\n')}

提示词已生成，准备创建识字小报...`;
    }

    // 验证输入参数
    validateInput(theme, title, vocabulary) {
        const errors = [];

        if (!theme || theme.trim().length === 0) {
            errors.push('主题不能为空');
        }

        if (!title || title.trim().length === 0) {
            errors.push('标题不能为空');
        }

        if (!vocabulary || vocabulary.length < 10) {
            errors.push('词汇数量不足（至少需要10个词汇）');
        }

        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }

    // 获取示例标题
    getExampleTitles(theme) {
        const examples = {
            '超市': ['走进超市', '快乐购物', '超市探险记'],
            '医院': ['快乐医院', '看病不害怕', '医院的一天'],
            '公园': ['美丽公园', '公园游玩', '公园的一天'],
            '学校': ['快乐学校', '上学去', '我们的学校'],
            '动物园': ['动物世界', '动物园之旅', '可爱动物'],
            '家庭': ['我的家', '快乐家庭', '我爱我家']
        };

        return examples[theme] || [`${theme}的一天`, `快乐的${theme}`, `${theme}探险记`];
    }

    // 生成多个标题建议
    generateTitleSuggestions(theme, vocabulary) {
        const suggestions = [];

        // 基础标题
        suggestions.push(`《${theme}》`);

        // 带"的"标题
        suggestions.push(`《快乐的${theme}》`);
        suggestions.push(`《${theme}的一天》`);

        // 带动词的标题
        const verbs = ['走进', '探索', '发现', '参观', '游玩'];
        suggestions.push(`《${verbs[Math.floor(Math.random() * verbs.length)]}${theme}》`);

        // 基于核心词汇的标题
        if (vocabulary.length > 0 && vocabulary[0]) {
            const coreWord = vocabulary[0].chinese;
            suggestions.push(`《${coreWord}和${theme}》`);
        }

        return suggestions.slice(0, 5);
    }
}