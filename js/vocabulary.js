// 词汇生成器 - 根据主题生成适合6-10岁儿童的词汇
class VocabularyGenerator {
    constructor() {
        // 词汇数据库 - 按主题和类别组织
        this.vocabularyDB = {
            '超市': {
                core: [
                    { english: 'cashier', chinese: '收银员' },
                    { english: 'shelf', chinese: '货架' },
                    { english: 'shopping_cart', chinese: '购物车' },
                    { english: 'customer', chinese: '顾客' },
                    { english: 'cash_register', chinese: '收银台' }
                ],
                items: [
                    { english: 'apple', chinese: '苹果' },
                    { english: 'banana', chinese: '香蕉' },
                    { english: 'milk', chinese: '牛奶' },
                    { english: 'bread', chinese: '面包' },
                    { english: 'toy', chinese: '玩具' },
                    { english: 'book', chinese: '书' },
                    { english: 'candy', chinese: '糖果' },
                    { english: 'juice', chinese: '果汁' },
                    { english: 'rice', chinese: '米饭' },
                    { english: 'egg', chinese: '鸡蛋' },
                    { english: 'meat', chinese: '肉' },
                    { english: 'fish', chinese: '鱼' }
                ],
                env: [
                    { english: 'entrance', chinese: '入口' },
                    { english: 'exit', chinese: '出口' },
                    { english: 'sign', chinese: '标牌' },
                    { english: 'light', chinese: '灯' },
                    { english: 'floor', chinese: '地板' },
                    { english: 'door', chinese: '门' },
                    { english: 'window', chinese: '窗户' },
                    { english: 'basket', chinese: '篮子' }
                ]
            },
            '医院': {
                core: [
                    { english: 'doctor', chinese: '医生' },
                    { english: 'nurse', chinese: '护士' },
                    { english: 'patient', chinese: '病人' },
                    { english: 'hospital', chinese: '医院' },
                    { english: 'clinic', chinese: '诊所' }
                ],
                items: [
                    { english: 'stethoscope', chinese: '听诊器' },
                    { english: 'thermometer', chinese: '温度计' },
                    { english: 'medicine', chinese: '药' },
                    { english: 'bandage', chinese: '绷带' },
                    { english: 'syringe', chinese: '注射器' },
                    { english: 'pill', chinese: '药片' },
                    { english: 'mask', chinese: '口罩' },
                    { english: 'gloves', chinese: '手套' },
                    { english: 'bed', chinese: '病床' },
                    { english: 'wheelchair', chinese: '轮椅' }
                ],
                env: [
                    { english: 'waiting_room', chinese: '等候室' },
                    { english: 'reception', chinese: '接待处' },
                    { english: 'emergency', chinese: '急诊' },
                    { english: 'pharmacy', chinese: '药房' },
                    { english: 'elevator', chinese: '电梯' },
                    { english: 'corridor', chinese: '走廊' },
                    { english: 'room', chinese: '病房' },
                    { english: 'sign', chinese: '标识' }
                ]
            },
            '公园': {
                core: [
                    { english: 'tree', chinese: '树' },
                    { english: 'flower', chinese: '花' },
                    { english: 'grass', chinese: '草' },
                    { english: 'bench', chinese: '长椅' },
                    { english: 'path', chinese: '小路' }
                ],
                items: [
                    { english: 'slide', chinese: '滑梯' },
                    { english: 'swing', chinese: '秋千' },
                    { english: 'seesaw', chinese: '跷跷板' },
                    { english: 'ball', chinese: '球' },
                    { english: 'kite', chinese: '风筝' },
                    { english: 'bicycle', chinese: '自行车' },
                    { english: 'picnic', chinese: '野餐' },
                    { english: 'fountain', chinese: '喷泉' },
                    { english: 'pond', chinese: '池塘' },
                    { english: 'duck', chinese: '鸭子' }
                ],
                env: [
                    { english: 'entrance', chinese: '大门' },
                    { english: 'exit', chinese: '出口' },
                    { english: 'fence', chinese: '栅栏' },
                    { english: 'light', chinese: '路灯' },
                    { english: 'sign', chinese: '指示牌' },
                    { english: 'statue', chinese: '雕像' },
                    { english: 'bridge', chinese: '桥' },
                    { english: 'garden', chinese: '花园' }
                ]
            },
            '学校': {
                core: [
                    { english: 'teacher', chinese: '老师' },
                    { english: 'student', chinese: '学生' },
                    { english: 'classroom', chinese: '教室' },
                    { english: 'school', chinese: '学校' },
                    { english: 'blackboard', chinese: '黑板' }
                ],
                items: [
                    { english: 'book', chinese: '书' },
                    { english: 'pencil', chinese: '铅笔' },
                    { english: 'desk', chinese: '课桌' },
                    { english: 'chair', chinese: '椅子' },
                    { english: 'backpack', chinese: '书包' },
                    { english: 'paper', chinese: '纸' },
                    { english: 'eraser', chinese: '橡皮' },
                    { english: 'ruler', chinese: '尺子' },
                    { english: 'crayon', chinese: '蜡笔' },
                    { english: 'scissors', chinese: '剪刀' }
                ],
                env: [
                    { english: 'playground', chinese: '操场' },
                    { english: 'library', chinese: '图书馆' },
                    { english: 'cafeteria', chinese: '食堂' },
                    { english: 'gym', chinese: '体育馆' },
                    { english: 'door', chinese: '门' },
                    { english: 'window', chinese: '窗户' },
                    { english: 'clock', chinese: '钟' },
                    { english: 'flag', chinese: '旗帜' }
                ]
            },
            '动物园': {
                core: [
                    { english: 'zookeeper', chinese: '饲养员' },
                    { english: 'ticket', chinese: '门票' },
                    { english: 'entrance', chinese: '入口' },
                    { english: 'cage', chinese: '笼子' },
                    { english: 'enclosure', chinese: '围栏' }
                ],
                items: [
                    { english: 'lion', chinese: '狮子' },
                    { english: 'tiger', chinese: '老虎' },
                    { english: 'elephant', chinese: '大象' },
                    { english: 'monkey', chinese: '猴子' },
                    { english: 'panda', chinese: '熊猫' },
                    { english: 'giraffe', chinese: '长颈鹿' },
                    { english: 'zebra', chinese: '斑马' },
                    { english: 'kangaroo', chinese: '袋鼠' },
                    { english: 'penguin', chinese: '企鹅' },
                    { english: 'dolphin', chinese: '海豚' }
                ],
                env: [
                    { english: 'sign', chinese: '指示牌' },
                    { english: 'path', chinese: '小路' },
                    { english: 'bench', chinese: '长椅' },
                    { english: 'map', chinese: '地图' },
                    { english: 'restaurant', chinese: '餐厅' },
                    { english: 'gift_shop', chinese: '礼品店' },
                    { english: 'pond', chinese: '池塘' },
                    { english: 'bridge', chinese: '桥' }
                ]
            },
            '家庭': {
                core: [
                    { english: 'father', chinese: '爸爸' },
                    { english: 'mother', chinese: '妈妈' },
                    { english: 'child', chinese: '孩子' },
                    { english: 'family', chinese: '家庭' },
                    { english: 'home', chinese: '家' }
                ],
                items: [
                    { english: 'sofa', chinese: '沙发' },
                    { english: 'table', chinese: '桌子' },
                    { english: 'chair', chinese: '椅子' },
                    { english: 'bed', chinese: '床' },
                    { english: 'television', chinese: '电视' },
                    { english: 'computer', chinese: '电脑' },
                    { english: 'phone', chinese: '电话' },
                    { english: 'book', chinese: '书' },
                    { english: 'toy', chinese: '玩具' },
                    { english: 'food', chinese: '食物' }
                ],
                env: [
                    { english: 'living_room', chinese: '客厅' },
                    { english: 'bedroom', chinese: '卧室' },
                    { english: 'kitchen', chinese: '厨房' },
                    { english: 'bathroom', chinese: '浴室' },
                    { english: 'door', chinese: '门' },
                    { english: 'window', chinese: '窗户' },
                    { english: 'light', chinese: '灯' },
                    { english: 'clock', chinese: '时钟' }
                ]
            }
        };

        // 通用词汇补充 - 用于未定义的主题
        this.commonVocabulary = {
            core: [
                { english: 'people', chinese: '人们' },
                { english: 'child', chinese: '孩子' },
                { english: 'adult', chinese: '成人' },
                { english: 'friend', chinese: '朋友' }
            ],
            items: [
                { english: 'box', chinese: '盒子' },
                { english: 'bag', chinese: '袋子' },
                { english: 'water', chinese: '水' },
                { english: 'food', chinese: '食物' },
                { english: 'color', chinese: '颜色' }
            ],
            env: [
                { english: 'building', chinese: '建筑' },
                { english: 'ground', chinese: '地面' },
                { english: 'sky', chinese: '天空' },
                { english: 'road', chinese: '道路' }
            ]
        };
    }

    // 根据主题生成词汇
    generate(theme) {
        // 查找匹配的主题
        let vocabData = this.vocabularyDB[theme];

        // 如果没有找到确切匹配，尝试模糊匹配
        if (!vocabData) {
            const matchedKey = this.findSimilarTheme(theme);
            vocabData = matchedKey ? this.vocabularyDB[matchedKey] : null;
        }

        // 如果仍然没有找到，使用通用词汇
        if (!vocabData) {
            vocabData = this.commonVocabulary;
        }

        // 从每个类别中选择词汇
        const selectedVocabulary = this.selectVocabulary(vocabData);

        return {
            theme: theme,
            vocabulary: selectedVocabulary,
            count: selectedVocabulary.length
        };
    }

    // 查找相似的主题
    findSimilarTheme(theme) {
        const themeLower = theme.toLowerCase();
        const keys = Object.keys(this.vocabularyDB);

        // 精确匹配
        for (let key of keys) {
            if (themeLower === key.toLowerCase()) {
                return key;
            }
        }

        // 部分匹配
        for (let key of keys) {
            if (themeLower.includes(key) || key.includes(themeLower)) {
                return key;
            }
        }

        // 关键词匹配
        const keywordMap = {
            '商店': '超市',
            '购物': '超市',
            '商场': '超市',
            '市场': '超市',
            '诊所': '医院',
            '看病': '医院',
            '花园': '公园',
            '游乐场': '公园',
            '广场': '公园',
            '教室': '学校',
            '读书': '学校',
            '上课': '学校',
            '家里': '家庭',
            '房子': '家庭',
            '动物': '动物园',
            '宠物': '动物园'
        };

        if (keywordMap[theme]) {
            return keywordMap[theme];
        }

        return null;
    }

    // 从词汇数据中选择词汇
    selectVocabulary(vocabData) {
        const selected = [];

        // 核心词汇（选择3-5个）
        const coreCount = this.getRandomInt(3, 5);
        selected.push(...this.randomSelect(vocabData.core, coreCount));

        // 常见物品（选择5-8个）
        const itemsCount = this.getRandomInt(5, 8);
        selected.push(...this.randomSelect(vocabData.items, itemsCount));

        // 环境词汇（选择3-5个）
        const envCount = this.getRandomInt(3, 5);
        selected.push(...this.randomSelect(vocabData.env, envCount));

        // 确保至少有15个词汇
        while (selected.length < 15) {
            // 从所有词汇中随机选择
            const allVocab = [...vocabData.core, ...vocabData.items, ...vocabData.env];
            const remaining = allVocab.filter(v => !selected.includes(v));
            if (remaining.length > 0) {
                selected.push(this.randomSelect(remaining, 1)[0]);
            } else {
                break;
            }
        }

        // 打乱顺序
        return this.shuffle(selected);
    }

    // 随机选择数组中的元素
    randomSelect(array, count) {
        const shuffled = [...array].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, Math.min(count, array.length));
    }

    // 生成随机整数
    getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    // 打乱数组顺序
    shuffle(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    // 获取所有可用主题
    getAvailableThemes() {
        return Object.keys(this.vocabularyDB);
    }

    // 获取主题示例
    getThemeExamples() {
        return {
            '超市': ['走进超市', '快乐购物', '超市探险'],
            '医院': ['快乐医院', '看病不害怕', '医院帮助'],
            '公园': ['美丽公园', '公园的一天', '公园游玩'],
            '学校': ['快乐学校', '上学去', '我们的学校'],
            '动物园': ['动物世界', '动物园之旅', '可爱动物'],
            '家庭': ['我的家', '快乐家庭', '我爱我家']
        };
    }
}