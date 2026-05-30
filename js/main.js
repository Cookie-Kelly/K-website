// ==================== 配置 ====================
const CONFIG = {
    theme: {
        dark: {
            bg: 'bg-darkBg',
            text: 'text-white',
            navBg: 'bg-darkBg/90',
            toggleBg: 'bg-gray-600',
            waveOpacity: '0.2'
        },
        light: {
            bg: 'bg-lightBg',
            text: 'text-gray-900',
            navBg: 'bg-lightBg/90',
            toggleBg: 'bg-yellow-400',
            waveOpacity: '0.1'
        }
    }
};

let isDark = true;
let isDropdownOpen = false;
let currentLang = 'zh';

const TRANSLATIONS = {
    zh: {
        'nav.home': '主页',
        'nav.education': '学习经历',
        'nav.skills': '技能',
        'nav.work': '工作经历',
        'nav.internship': '实习经历',
        'nav.projects': '个人项目',
        'nav.hobbies': '爱好',
        'nav.contact': '联系我',
        'nav.theme': '主题',
        'nav.language': '语言',
        'hero.greeting': 'Hi all, I\'m',
        'hero.desc': '联合利华市场部管理培训生，伦敦国王学院数字资产和媒体管理硕士。专注于商业分析、市场战略与整合营销。😉',
        'section.skills': 'What I do',
        'skills.tagline': '商业分析、数据可视化、项目管理、整合营销、品牌策略',
        'skill.zh.label': '中文',
        'skill.zh.tip': '母语',
        'skill.en.label': '英语',
        'skill.en.tip': 'TOFEL 104 GRE 321',
        'skill.fr.label': '法语',
        'skill.fr.tip': 'TEF A2',
        'skill.ja.label': '日语',
        'skill.ja.tip': 'JLPT N2',
        'skill.ko.label': '韩语',
        'skill.ko.tip': '日常对话',
        'section.education': '学习经历',
        'edu.kcl.school': '伦敦国王学院',
        'edu.kcl.degree': '硕士｜数字资产和媒体管理',
        'edu.kcl.date': '2022年9月 - 2023年12月',
        'edu.kcl.focus': '专注于媒体和数据交叉学科',
        'edu.kcl.courses': '·数据收集和分析（R），网络技术（HTML, CSS），数字资产和媒体管理，数字企业商业，地图应用程序和网络(GIS)',
        'edu.njust.school': '南京理工大学',
        'edu.njust.degree': '学士｜广播电视学/会计学',
        'edu.njust.date': '2018年9月 - 2022年6月',
        'edu.njust.honors.roles': '社联宣传部部长｜优秀学生干部',
        'edu.njust.honors.awards': 'APMCM亚太杯数学建模竞赛三等奖｜梨视频港澳台大学生新锐榜最佳创意和最佳制作奖',
        'edu.njust.focus': '专注于媒体和商业数理交叉学科',
        'edu.njust.courses': '·概率论与数理统计，线性代数，高等数学，统计学原理，宏微观经济学，会计学原理，消费行为学，市场营销，传播学概论',
        'edu.cefls.school': '成都市实验外国语学校',
        'edu.cefls.degree': '双语实验班',
        'edu.cefls.date': '2012年9月 - 2018年6月',
        'section.work': '工作经历',
        'work.company': '联合利华',
        'work.role': '市场部管理培训生',
        'work.meta': '上海｜2024年6月 - 至今',
        'work.p1.title': '商业分析',
        'work.p1.d1': '市场进入分析',
        'work.p1.d2': '竞品分析',
        'work.p1.d3': '用户情感分析',
        'work.p1.d4': '定价有效性分析',
        'work.p1.d5': '产品生命周期分析',
        'work.p2.title': '整合营销',
        'work.p2.d1': '明星营销（单日GMV 150W+）',
        'work.p2.d2': '社交媒体营销（CPS UV+91%，Search Index+236%）',
        'work.p2.d3': '电商营销（A/B test CTR +3%，CVR +8%）',
        'work.p3.title': '产品开发',
        'work.p3.d1': '产品概念设计',
        'work.p3.d2': '品牌策略',
        'work.p3.d3': '商业论证',
        'work.p3.d4': '项目管理（6个月本地化4条国际产品线，5个SKU）',
        'section.internship': '实习经历',
        'intern.gtht.company': '国泰君安',
        'intern.gtht.role': '投行事业部实习生',
        'intern.gtht.meta': '北京｜2023年5月 - 2023年8月',
        'intern.gtht.t1': '行业研究',
        'intern.gtht.t2': '市场调研',
        'intern.gtht.t3': '公司研究',
        'intern.gtht.d1': '分析近5年新能源汽车产量、销量、渗透率和增长情况，调研新能源汽车产业端和消费端区域发展情况。对充电桩、换电站及其运营商进行对比分析，计算其年复合增长率并对未来市场规模做出预测并撰写分析报告',
        'intern.gtht.d2': '分析碳捕捉、收集和封存技术的主要应用场景和目标，调查国内外头部能源企业的情况。对国内外碳交易所、碳交易产品和碳交易模式进行研究。调查国内居民和工业端碳排放结构，对居民和城市碳排放量进行市场规模研判',
        'intern.loreal.company': '欧莱雅',
        'intern.loreal.role': '电子商务市场实习生',
        'intern.loreal.meta': '上海｜2021年6月 - 2021年9月',
        'intern.loreal.t1': '数据分析',
        'intern.loreal.t2': '销量预测',
        'intern.loreal.t3': '竞品分析',
        'intern.loreal.t4': '活动设计',
        'intern.loreal.d1': '优化产品和价格策略，进行销量和折扣之间的相关性分析，在数据分析基础上建立线性回归模型，得出线性方程之间的拟合度，下调价格后使得销售额提升5%',
        'intern.loreal.d2': '整合品牌和产品的数据排名，定期追踪化妆品行业趋势和畅销产品走势，对比本品和竞品在不同时间维度的指标，拉取数据比较下单额和实际出库额之间差值比率，找出出库率较低产品',
        'intern.bytedance.company': '字节跳动',
        'intern.bytedance.role': '国际化商业产品运营实习生',
        'intern.bytedance.meta': '北京｜2021年6月 - 2021年9月',
        'intern.bytedance.t1': '需求调研',
        'intern.bytedance.t2': '竞品分析',
        'intern.bytedance.t3': '产品运营',
        'intern.bytedance.t4': 'A/B test',
        'intern.bytedance.d1': '负责 TikTok 国际化广告平台产品运营，推动新产品功能的上线发布和产品使用率的提升',
        'intern.bytedance.d2': '对 TikTok 产品私信功能需求进行竞品分析和需求调研，收集各大区的产品反馈，深入了解业务难点形成业务需求，与各国负责人交流，使用 Python 中 Matplotlib 形成分析图表，产出报告确定产品开发优先级，从而影响产品开发的进度',
        'section.projects': '个人项目',
        'proj.p1.title': '国家级期刊论文',
        'proj.p1.detail': 'ISSN 1674-6708《科技传播》《网络环境下的人物构建对文化传播的影响》，第一作者，发表期数290期',
        'proj.p2.title': '专家影评的NLP情感分析',
        'proj.p2.detail': '硕士毕业论文使用Python对14万+数据进行清洗和预处理，使用NLP中的情感分析和主题建模技术分析电影类型与语言在专家影评中的作用并生成词云',
        'proj.p3.title': '画廊网站设计',
        'proj.p3.detail': '使用HTML5, CSS3, Bootstrap和Javascript构建人物画画廊网站，反映不同画作所代表的不同文化价值观和时代取向',
        'proj.p4.title': 'Coffee Consumption Marketing Strategy',
        'proj.p4.detail': '利用R语言探究咖啡消费习惯和咖啡店营销策略之间的关系，使用卡方检验与费舍尔精确测试分析消费频率与营销策略的关联',
        'proj.p5.title': 'UniFriends应用程序概念设计',
        'proj.p5.detail': '基于事件的在线社交平台，供大学生找到相同兴趣的朋友。使用Figma完成草图，构建完整的数字产品制作及商业化流程',
        'proj.p6.title': 'QGIS Visualization',
        'proj.p6.detail': '从维基百科提取数据，在QGIS中将坐标转换为地理点，研究伦敦博物馆与地铁区域之间的关联，揭示文化遗产分布与公共交通之间的关系',
        'section.hobbies': '爱好',
        'hobbies.travelTitle': '我热衷于体验不同国家的文化 ✈️',
        'hobbies.findMe': '如果你找不到我，我可能在',
        'hobbies.threeWords': '如果用三个词形容我可能是',
        'hobbies.find.work': '工作中',
        'hobbies.find.tennis': '网球',
        'hobbies.find.pilates': '普拉提',
        'hobbies.find.read': '看书',
        'hobbies.find.film': '看电影',
        'hobbies.find.stock': '研究股票',
        'hobbies.bulb.c1': '好奇心',
        'hobbies.bulb.c2': '学习力',
        'hobbies.bulb.c3': '自驱力',
        'contact.invite': '如果你和我一样对世界充满好奇和热情，欢迎联系我',
        'contact.phone': '+(86) 19821822789',
        'page.title': 'Xueying Kou - 个人作品集',
        'aria.menu': '打开菜单',
        'aria.theme': '切换主题',
        'link.xhs': '小红书',
        'skill.ja.icon': '日',
        'skill.ko.icon': '한',
        'alt.paper': '论文'
    },
    en: {
        'nav.home': 'Home',
        'nav.education': 'Education',
        'nav.skills': 'Skills',
        'nav.work': 'Experience',
        'nav.internship': 'Internships',
        'nav.projects': 'Projects',
        'nav.hobbies': 'Hobbies',
        'nav.contact': 'Contact',
        'nav.theme': 'Theme',
        'nav.language': 'Language',
        'hero.greeting': "Hi, I'm",
        'hero.desc': "Unilever Marketing Management Trainee. MSc in Digital Assets and Media Management at King's College London. Focused on business analytics, marketing strategy, and integrated marketing. 😉",
        'section.skills': 'What I Do',
        'skills.tagline': 'Business Analytics, Data Visualization, Project Management, Integrated Marketing, Brand Strategy',
        'skill.zh.label': 'Chinese',
        'skill.zh.tip': 'Native',
        'skill.en.label': 'English',
        'skill.en.tip': 'TOEFL 104, GRE 321',
        'skill.fr.label': 'French',
        'skill.fr.tip': 'TEF A2',
        'skill.ja.label': 'Japanese',
        'skill.ja.tip': 'JLPT N2',
        'skill.ko.label': 'Korean',
        'skill.ko.tip': 'Conversational',
        'section.education': 'Education',
        'edu.kcl.school': "King's College London",
        'edu.kcl.degree': 'MSc | Digital Assets and Media Management',
        'edu.kcl.date': 'Sep 2022 - Dec 2023',
        'edu.kcl.focus': 'Focused on the intersection of media and data',
        'edu.kcl.courses': '·Data collection and analysis (R), web technologies (HTML, CSS), digital assets and media management, digital enterprise business, mapping applications and networks (GIS)',
        'edu.njust.school': 'Nanjing University of Science and Technology',
        'edu.njust.degree': 'BA | Broadcasting and Telecommunications / Accounting',
        'edu.njust.date': 'Sep 2018 - Jun 2022',
        'edu.njust.honors.roles': 'Student Union Publicity Director | Outstanding Student Leader',
        'edu.njust.honors.awards': 'APMCM Third Prize | Pear Video Best Creativity & Production Award',
        'edu.njust.focus': 'Focused on the intersection of media, business, and quantitative methods',
        'edu.njust.courses': '·Probability & statistics, linear algebra, calculus, statistics, micro/macro economics, accounting, consumer behavior, marketing, communication',
        'edu.cefls.school': 'Chengdu Experimental Foreign Languages School',
        'edu.cefls.degree': 'Bilingual Experimental Class',
        'edu.cefls.date': 'Sep 2012 - Jun 2018',
        'section.work': 'Work Experience',
        'work.company': 'Unilever',
        'work.role': 'Marketing Management Trainee',
        'work.meta': 'Shanghai | Jun 2024 - Present',
        'work.p1.title': 'Business Analytics',
        'work.p1.d1': 'Market entry analysis',
        'work.p1.d2': 'Competitive analysis',
        'work.p1.d3': 'Sentiment analysis',
        'work.p1.d4': 'Pricing effectiveness analysis',
        'work.p1.d5': 'Product lifecycle analysis',
        'work.p2.title': 'Integrated Marketing',
        'work.p2.d1': 'Celebrity campaigns (single-day GMV 1.5M+ CNY)',
        'work.p2.d2': 'Social media marketing (CPS UV +91%, Search Index +236%)',
        'work.p2.d3': 'E-commerce marketing (A/B test CTR +3%, CVR +8%)',
        'work.p3.title': 'Product Development',
        'work.p3.d1': 'Product concept design',
        'work.p3.d2': 'Brand strategy',
        'work.p3.d3': 'Business case development',
        'work.p3.d4': 'Project management (localized 4 global lines, 5 SKUs in 6 months)',
        'section.internship': 'Internships',
        'intern.gtht.company': 'Guotai Haitong Securities',
        'intern.gtht.role': 'Investment Banking Intern',
        'intern.gtht.meta': 'Beijing | May 2023 - Aug 2023',
        'intern.gtht.t1': 'Industry research',
        'intern.gtht.t2': 'Market research',
        'intern.gtht.t3': 'Company research',
        'intern.gtht.d1': 'Analyzed 5-year NEV production, sales, penetration and growth; researched regional industry and consumer trends; compared charging/swapping operators, forecast market size and wrote reports.',
        'intern.gtht.d2': 'Researched CCUS applications and leading energy firms; studied carbon exchanges, products and trading models; analyzed residential/industrial emissions and market sizing.',
        'intern.loreal.company': "L'Oréal",
        'intern.loreal.role': 'E-commerce Marketing Intern',
        'intern.loreal.meta': 'Shanghai | Jun 2021 - Sep 2021',
        'intern.loreal.t1': 'Data analysis',
        'intern.loreal.t2': 'Sales forecasting',
        'intern.loreal.t3': 'Competitive analysis',
        'intern.loreal.t4': 'Campaign design',
        'intern.loreal.d1': 'Optimized pricing strategy via correlation analysis and linear regression; price adjustment increased sales by 5%.',
        'intern.loreal.d2': 'Tracked brand rankings and industry trends; compared KPIs vs. competitors and identified low fulfillment-rate products.',
        'intern.bytedance.company': 'ByteDance',
        'intern.bytedance.role': 'TikTok Product Marketing Intern',
        'intern.bytedance.meta': 'Beijing | Jun 2021 - Sep 2021',
        'intern.bytedance.t1': 'User research',
        'intern.bytedance.t2': 'Competitive analysis',
        'intern.bytedance.t3': 'Product operations',
        'intern.bytedance.t4': 'A/B testing',
        'intern.bytedance.d1': 'Operated TikTok global ads platform; drove new feature launches and adoption.',
        'intern.bytedance.d2': 'Led competitive analysis and research for TikTok DM features; synthesized regional feedback into requirements and prioritized roadmap with data reports.',
        'section.projects': 'Projects',
        'proj.p1.title': 'National Journal Publication',
        'proj.p1.detail': 'ISSN 1674-6708 Science Communication — "Character Building in the Network Environment and Its Impact on Cultural Transmission", first author, Issue 290',
        'proj.p2.title': 'NLP Sentiment Analysis of Expert Film Reviews',
        'proj.p2.detail': 'Master\'s thesis: used Python to clean and preprocess 140,000+ records; applied NLP sentiment analysis and topic modeling to study how film genre and language function in expert reviews; generated word clouds.',
        'proj.p3.title': 'Gallery Website Design',
        'proj.p3.detail': 'Built a portrait gallery website with HTML5, CSS3, Bootstrap and JavaScript, reflecting the cultural values and historical orientations represented by different artworks.',
        'proj.p4.title': 'Coffee Consumption Marketing Strategy',
        'proj.p4.detail': 'Used R to explore the relationship between coffee consumption habits and café marketing strategies; applied chi-square tests and Fisher\'s exact tests to analyze links between purchase frequency and marketing tactics.',
        'proj.p5.title': 'UniFriends App Concept Design',
        'proj.p5.detail': 'Event-based online social platform helping university students find friends with shared interests; created Figma prototypes and built a full digital product development and commercialization workflow.',
        'proj.p6.title': 'QGIS Visualization',
        'proj.p6.detail': 'Extracted data from Wikipedia and converted coordinates into geographic points in QGIS; studied relationships between London museums and transit zones, revealing links between cultural heritage distribution and public transportation.',
        'section.hobbies': 'Hobbies',
        'hobbies.travelTitle': 'I love experiencing cultures around the world ✈️',
        'hobbies.findMe': "If you can't find me, I might be",
        'hobbies.threeWords': 'Three words that might describe me',
        'hobbies.find.work': 'Working',
        'hobbies.find.tennis': 'Playing tennis',
        'hobbies.find.pilates': 'Doing pilates',
        'hobbies.find.read': 'Reading',
        'hobbies.find.film': 'Watching films',
        'hobbies.find.stock': 'Researching stocks',
        'hobbies.bulb.c1': 'Curiosity',
        'hobbies.bulb.c2': 'Learning agility',
        'hobbies.bulb.c3': 'Self-drive',
        'contact.invite': 'If you share my curiosity and passion for the world, feel free to reach out',
        'contact.phone': '+(86) 19821822789',
        'page.title': 'Xueying Kou - Portfolio',
        'aria.menu': 'Open menu',
        'aria.theme': 'Toggle theme',
        'link.xhs': 'Xiaohongshu (RED)',
        'skill.ja.icon': 'JA',
        'skill.ko.icon': 'KO',
        'alt.paper': 'Research paper'
    }
};

const TRAVEL_COUNTRIES = [
    { name: '中国', nameEn: 'China', flag: '🇨🇳', x: 4 },
    { name: '韩国', nameEn: 'South Korea', flag: '🇰🇷', x: 12 },
    { name: '日本', nameEn: 'Japan', flag: '🇯🇵', x: 20 },
    { name: '新加坡', nameEn: 'Singapore', flag: '🇸🇬', x: 28 },
    { name: '泰国', nameEn: 'Thailand', flag: '🇹🇭', x: 36 },
    { name: '菲律宾', nameEn: 'Philippines', flag: '🇵🇭', x: 44 },
    { name: '斐济', nameEn: 'Fiji', flag: '🇫🇯', x: 52 },
    { name: '意大利', nameEn: 'Italy', flag: '🇮🇹', x: 60 },
    { name: '英国', nameEn: 'United Kingdom', flag: '🇬🇧', x: 68 },
    { name: '瑞士', nameEn: 'Switzerland', flag: '🇨🇭', x: 76 },
    { name: '法国', nameEn: 'France', flag: '🇫🇷', x: 84 },
    { name: '美国', nameEn: 'United States', flag: '🇺🇸', x: 92 }
];

const elements = {
    body: document.getElementById('body'),
    navbar: document.getElementById('navbar'),
    themeToggle: document.getElementById('themeToggle'),
    toggleThumb: document.getElementById('toggleThumb'),
    navDropdown: document.getElementById('navDropdown'),
    navMenuWrap: document.getElementById('navMenuWrap'),
    menuBtn: document.getElementById('menuBtn'),
    backToTop: document.getElementById('backToTop'),
    langToggle: document.getElementById('langToggle')
};

function applyTheme(dark) {
    isDark = dark;
    const theme = isDark ? CONFIG.theme.dark : CONFIG.theme.light;
    elements.body.className = `${theme.bg} ${theme.text} transition-colors duration-500 ${isDark ? 'theme-dark' : 'theme-light'}`;
    elements.navbar.className = `fixed top-0 w-full z-50 ${theme.navBg} backdrop-blur-md border-b transition-colors duration-500 ${isDark ? 'border-white/10' : 'border-gray-200'}`;
    elements.toggleThumb.style.transform = isDark ? 'translateX(0)' : 'translateX(28px)';
    elements.toggleThumb.innerHTML = isDark ? '🌙' : '☀️';
    elements.themeToggle.className = `relative w-14 h-7 rounded-full ${theme.toggleBg} transition-colors duration-300 shrink-0`;

    const hero = document.getElementById('home');
    if (hero) {
        hero.classList.toggle('hero-dark', isDark);
        hero.classList.toggle('hero-light', !isDark);
    }

    window.cometTrail?.resize?.();

    document.querySelectorAll('.intern-card').forEach(card => {
        if (!isDark) card.classList.add('bg-white');
        else card.classList.remove('bg-white');
    });
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

function toggleTheme() {
    applyTheme(!isDark);
}

function openDropdown() {
    isDropdownOpen = true;
    elements.navDropdown.classList.add('active');
    elements.menuBtn.setAttribute('aria-expanded', 'true');
}
function closeDropdown() {
    isDropdownOpen = false;
    elements.navDropdown.classList.remove('active');
    elements.menuBtn.setAttribute('aria-expanded', 'false');
}
function toggleDropdown() {
    isDropdownOpen ? closeDropdown() : openDropdown();
}

function handleScroll() {
    elements.backToTop.classList.toggle('visible', window.scrollY > 500);
    elements.navbar.classList.toggle('shadow-lg', window.scrollY > 10);
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                closeDropdown();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

function initEducationSlide() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.edu-item').forEach(item => observer.observe(item));
}

function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.work-glass-card, .project-portrait, .intern-card').forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = `all 0.6s ease ${i * 0.08}s`;
        observer.observe(el);
    });
}

function updateTravelCountryNames(lang) {
    document.querySelectorAll('.travel-node').forEach((node, i) => {
        const c = TRAVEL_COUNTRIES[i];
        if (!c) return;
        const nameEl = node.querySelector('.country-name');
        if (nameEl) nameEl.textContent = lang === 'en' ? c.nameEn : c.name;
    });
}

function setLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = TRANSLATIONS[lang]['page.title'];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (TRANSLATIONS[lang][key]) el.textContent = TRANSLATIONS[lang][key];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        const key = el.getAttribute('data-i18n-aria');
        if (TRANSLATIONS[lang][key]) el.setAttribute('aria-label', TRANSLATIONS[lang][key]);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (TRANSLATIONS[lang][key]) el.setAttribute('title', TRANSLATIONS[lang][key]);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
        const key = el.getAttribute('data-i18n-alt');
        if (TRANSLATIONS[lang][key]) el.setAttribute('alt', TRANSLATIONS[lang][key]);
    });
    updateTravelCountryNames(lang);
    document.querySelectorAll('.lang-opt').forEach(opt => {
        opt.classList.toggle('active', opt.dataset.langOpt === lang);
    });
    localStorage.setItem('lang', lang);
}

function initI18n() {
    const saved = localStorage.getItem('lang');
    setLanguage(saved === 'en' ? 'en' : 'zh');
    elements.langToggle.addEventListener('click', (e) => {
        const opt = e.target.closest('[data-lang-opt]');
        if (opt) setLanguage(opt.dataset.langOpt);
    });
}

function initTravelMap() {
    const container = document.getElementById('travelNodes');
    if (!container) return;

    function waveY(percent) {
        const t = percent / 100;
        return 60 + Math.sin(t * Math.PI * 2) * 22;
    }

    TRAVEL_COUNTRIES.forEach((c, i) => {
        const row = i < 6 ? 0 : 1;
        const col = i < 6 ? i : i - 6;
        const xPct = row === 0 ? 4 + col * 15 : 11 + col * 15;
        const yPct = row === 0 ? waveY(xPct) * 0.55 + 8 : waveY(xPct) * 0.55 + 52;
        const node = document.createElement('div');
        node.className = 'travel-node';
        node.style.left = `${xPct}%`;
        node.style.top = `${yPct}%`;
        node.innerHTML = `<span class="flag">${c.flag}</span><span class="country-name">${currentLang === 'en' ? c.nameEn : c.name}</span>`;
        node.addEventListener('mouseenter', () => node.classList.add('lit'));
        node.addEventListener('mouseleave', () => node.classList.remove('lit'));
        container.appendChild(node);
    });

    const footprint = document.getElementById('footprint');
    if (footprint) {
        let progress = 0;
        setInterval(() => {
            progress = (progress + 0.004) % 1;
            const xPct = progress * 100;
            const y = waveY(xPct) * 0.55 + 10;
            footprint.style.left = `${xPct}%`;
            footprint.style.top = `${y}px`;
            footprint.style.opacity = progress < 0.02 || progress > 0.98 ? '0' : '0.95';
            const nodes = container.querySelectorAll('.travel-node');
            const idx = Math.min(nodes.length - 1, Math.floor(progress * nodes.length));
            nodes.forEach((n, i) => n.classList.toggle('lit', i === idx));
        }, 40);
    }
}

function initImageCarousels() {
    function cycle(selector) {
        const imgs = document.querySelectorAll(selector);
        if (imgs.length < 2) return;
        let idx = 0;
        setInterval(() => {
            imgs[idx].classList.remove('active');
            idx = (idx + 1) % imgs.length;
            imgs[idx].classList.add('active');
        }, 3000);
    }
    cycle('.nlp-img');
    cycle('.uni-img');
}

function init() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') applyTheme(false);
    else applyTheme(true);

    elements.themeToggle.addEventListener('click', (e) => { e.stopPropagation(); toggleTheme(); });
    elements.menuBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleDropdown(); });
    elements.backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', () => window.cometTrail?.resize?.());

    document.addEventListener('click', (e) => {
        if (isDropdownOpen && !elements.navMenuWrap.contains(e.target)) closeDropdown();
    });
    elements.navDropdown.querySelectorAll('.nav-dropdown-link').forEach(l => l.addEventListener('click', closeDropdown));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDropdown(); });

    initI18n();
    initSmoothScroll();
    initEducationSlide();
    initScrollReveal();
    initTravelMap();
    initImageCarousels();
}

document.addEventListener('DOMContentLoaded', init);
