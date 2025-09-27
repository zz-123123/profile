// 获取DOM元素
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const contactForm = document.getElementById('contact-form');
const navItems = document.querySelectorAll('.nav-links a');
const scrollLinks = document.querySelectorAll('a[href^="#"]');
const langToggle = document.getElementById('lang-toggle');
const themeToggle = document.getElementById('theme-toggle');

// 多语言数据
const translations = {
    'zh-CN': {
        'title': '个人作品集',
        'logo': '我的作品集',
        'nav': {
            'about': '关于我',
            'projects': '项目',
            'contact': '联系我'
        },
        'hero': {
            'welcome': '欢迎来到我的个人作品集',
            'subtitle': '展示我的技能和项目',
            'view_work': '查看作品'
        },
        'about': {
            'title': '关于我',
            'intro1': '你好！我是一名专业的Python开发者，专注于消息中间件、实时数据处理和高可用架构设计。我热爱技术，喜欢探索新的解决方案。',
            'intro2': '除了编程，我还喜欢Rust语言，以及《幸运星》、《孤独摇滚》、《摇曳露营》等动漫作品。我相信技术与人文的结合能够创造出更美好的世界。'
        },
        'skills': {
            'python': 'Python开发',
            'web': 'Web开发',
            'system': '系统编程'
        },
        'timeline': {
            'title': '专业经历',
            'edu1': '广州软件学院',
            'edu1_desc': '计算机科学本科',
            'exp1': 'OpenAI',
            'exp1_desc': '软件工程师',
            'exp2': 'Google',
            'exp2_desc': '软件工程师'
        },
        'achievements': {
            'title': '个人成就',
            'achievement1': '广州软件学院优秀毕业生',
            'achievement2': '微软MVP',
            'achievement3': '华为开发者认证'
        },
        'projects': {
            'title': '我的项目',
            'view_details': '查看详情',
            'project1': {
                'title': '智能任务管理系统',
                'description': '基于React和Node.js开发的全栈任务管理应用，支持任务分类、优先级设置、团队协作和智能提醒功能，提高工作效率30%。'
            },
            'project2': {
                'title': '电商数据分析平台',
                'description': '使用Python和机器学习技术构建的电商数据分析平台，实现销售趋势预测、用户行为分析和商品推荐系统，准确率达85%。'
            },
            'project3': {
                'title': '移动健康监测应用',
                'description': '采用Flutter开发的跨平台健康监测应用，集成心率监测、运动追踪和健康报告生成功能，用户量超过10万。'
            }
        },
        'contact': {
            'title': '联系我',
            'name': '姓名',
            'name_placeholder': '请输入您的姓名',
            'email': '邮箱',
            'email_placeholder': '请输入您的邮箱地址',
            'message': '留言',
            'message_placeholder': '请输入您想说的话...',
            'send': '发送消息',
            'website': '个人网页：',
            'email_label': '邮箱：',
            'personal_website': '个人主页',
            'email_link': '邮箱',
            'phone': '电话：'
        },
        'footer': {
            'copyright': '&copy; 2023 我的个人作品集. 保留所有权利。'
        },
        'form': {
            'success_title': '提交成功！',
            'success_message': '感谢您的留言！我会尽快回复您。',
            'close': '关闭',
            'validation_error': '请填写所有必填字段'
        }
    },
    'en': {
        'title': 'Personal Portfolio',
        'logo': 'My Portfolio',
        'nav': {
            'about': 'About Me',
            'projects': 'Projects',
            'contact': 'Contact Me'
        },
        'hero': {
            'welcome': 'Welcome to My Personal Portfolio',
            'subtitle': 'Showcasing My Skills and Projects',
            'view_work': 'View My Work'
        },
        'about': {
            'title': 'About Me',
            'intro1': 'Hello! I am a professional Python developer specializing in message middleware, real-time data processing, and high-availability architecture design. I love technology and enjoy exploring new solutions.',
            'intro2': 'Besides programming, I also enjoy the Rust language, as well as anime works like "Lucky Star", "Bocchi the Rock!", and "Laid-Back Camp". I believe that the combination of technology and humanities can create a better world.'
        },
        'skills': {
            'python': 'Python Development',
            'web': 'Web Development',
            'system': 'System Programming'
        },
        'timeline': {
            'title': 'Professional Experience',
            'edu1': 'Guangzhou Software College',
            'edu1_desc': 'Computer Science Bachelor',
            'exp1': 'OpenAI',
            'exp1_desc': 'Software Engineer',
            'exp2': 'Google',
            'exp2_desc': 'Software Engineer'
        },
        'achievements': {
            'title': 'Personal Achievements',
            'achievement1': 'Outstanding Graduate of Guangzhou Software College',
            'achievement2': 'Microsoft MVP',
            'achievement3': 'Huawei Developer Certification'
        },
        'projects': {
            'title': 'My Projects',
            'view_details': 'View Details',
            'project1': {
                'title': 'Smart Task Management System',
                'description': 'A full-stack task management application developed with React and Node.js, supporting task categorization, priority setting, team collaboration, and intelligent reminders, improving work efficiency by 30%.'
            },
            'project2': {
                'title': 'E-commerce Data Analysis Platform',
                'description': 'An e-commerce data analysis platform built with Python and machine learning technology, implementing sales trend prediction, user behavior analysis, and product recommendation systems with 85% accuracy.'
            },
            'project3': {
                'title': 'Mobile Health Monitoring App',
                'description': 'A cross-platform health monitoring application developed with Flutter, integrating heart rate monitoring, exercise tracking, and health report generation features, with over 100,000 users.'
            }
        },
        'contact': {
            'title': 'Contact Me',
            'name': 'Name',
            'name_placeholder': 'Please enter your name',
            'email': 'Email',
            'email_placeholder': 'Please enter your email address',
            'message': 'Message',
            'message_placeholder': 'Please enter what you want to say...',
            'send': 'Send Message',
            'website': 'Website:',
            'email_label': 'Email:',
            'personal_website': 'Personal Website',
            'email_link': 'Email',
            'phone': 'Phone:'
        },
        'footer': {
            'copyright': '&copy; 2023 My Personal Portfolio. All rights reserved.'
        },
        'form': {
            'success_title': 'Submission Successful!',
            'success_message': 'Thank you for your message! I will reply to you as soon as possible.',
            'close': 'Close',
            'validation_error': 'Please fill in all required fields'
        }
    }
};

// 当前语言设置
let currentLanguage = 'zh-CN';

// 初始化语言
function initLanguage() {
    const savedLanguage = localStorage.getItem('preferredLanguage');
    if (savedLanguage && translations[savedLanguage]) {
        currentLanguage = savedLanguage;
    } else {
        currentLanguage = 'zh-CN'; // 默认语言
    }
    updateLanguage();
    langToggle.textContent = currentLanguage === 'zh-CN' ? 'EN' : '中';
}

// 更新页面语言
function updateLanguage() {
    // 更新HTML lang属性
    document.documentElement.lang = currentLanguage;
    
    // 更新所有带有data-i18n属性的元素
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (key) {
            const value = getNestedTranslation(key, translations[currentLanguage]);
            if (value) {
                element.textContent = value;
            }
        }
    });
    
    // 更新所有带有data-i18n-placeholder属性的元素
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        if (key) {
            const value = getNestedTranslation(key, translations[currentLanguage]);
            if (value) {
                element.placeholder = value;
            }
        }
    });
    
    // 保存语言偏好
    localStorage.setItem('preferredLanguage', currentLanguage);
}

// 获取嵌套翻译值的辅助函数
function getNestedTranslation(key, translationObj) {
    const keys = key.split('.');
    let value = translationObj;
    for (const k of keys) {
        if (value && typeof value === 'object' && value[k] !== undefined) {
            value = value[k];
        } else {
            return null;
        }
    }
    return typeof value === 'string' ? value : null;
}

// 语言切换事件
langToggle.addEventListener('click', () => {
    currentLanguage = currentLanguage === 'zh-CN' ? 'en' : 'zh-CN';
    updateLanguage();
    langToggle.textContent = currentLanguage === 'zh-CN' ? 'EN' : '中';
});

// 汉堡菜单交互
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    toggleHamburgerIcon();
});

// 切换汉堡菜单图标样式
function toggleHamburgerIcon() {
    const spans = hamburger.querySelectorAll('span');
    spans[0].classList.toggle('rotate-up');
    spans[1].classList.toggle('hide');
    spans[2].classList.toggle('rotate-down');
}

// 为导航链接添加点击事件
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        toggleHamburgerIcon();
    });
});

// 表单提交处理
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // 简单的表单验证
        if (!name || !email || !message) {
            alert(translations[currentLanguage].form.validation_error);
            return;
        }
        
        // 模拟表单提交
        console.log('表单提交数据:', {
            name,
            email,
            message
        });
        
        // 显示提交成功消息 - 带SVG图标
        showSuccessMessage();
        
        // 重置表单
        contactForm.reset();
    });
}

// 自定义成功提示消息函数
function showSuccessMessage() {
    // 创建弹窗容器
    const successContainer = document.createElement('div');
    successContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        animation: fadeIn 0.3s ease-in-out;
    `;
    
    // 创建弹窗内容
    const successBox = document.createElement('div');
    successBox.style.cssText = `
        background-color: white;
        padding: 30px;
        border-radius: 10px;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        max-width: 400px;
        width: 90%;
        animation: slideUp 0.3s ease-out;
    `;
    
    // 创建SVG成功图标
    const successIcon = document.createElement('div');
    successIcon.innerHTML = `
        <svg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
            <circle cx="40" cy="40" r="38" fill="#27ae60" stroke="#27ae60" stroke-width="4"/>
            <path d="M25,40 L35,50 L55,30" stroke="white" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    `;
    successIcon.style.marginBottom = '20px';
    
    // 创建标题和消息
    const title = document.createElement('h3');
    title.textContent = translations[currentLanguage].form.success_title;
    title.style.fontSize = '24px';
    title.style.marginBottom = '10px';
    title.style.color = '#333';
    
    const message = document.createElement('p');
    message.textContent = translations[currentLanguage].form.success_message;
    message.style.fontSize = '16px';
    message.style.color = '#666';
    message.style.marginBottom = '20px';
    
    // 创建关闭按钮
    const closeButton = document.createElement('button');
    closeButton.textContent = translations[currentLanguage].form.close;
    closeButton.style.cssText = `
        background-color: #f39c12;
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 5px;
        cursor: pointer;
        font-size: 16px;
        transition: background-color 0.3s;
    `;
    
    closeButton.addEventListener('mouseover', () => {
        closeButton.style.backgroundColor = '#e67e22';
    });
    
    closeButton.addEventListener('mouseout', () => {
        closeButton.style.backgroundColor = '#f39c12';
    });
    
    closeButton.addEventListener('click', () => {
        successContainer.style.animation = 'fadeOut 0.3s ease-in-out';
        successBox.style.animation = 'slideDown 0.3s ease-out';
        
        setTimeout(() => {
            document.body.removeChild(successContainer);
        }, 300);
    });
    
    // 组装弹窗
    successBox.appendChild(successIcon);
    successBox.appendChild(title);
    successBox.appendChild(message);
    successBox.appendChild(closeButton);
    successContainer.appendChild(successBox);
    
    // 添加到文档
    document.body.appendChild(successContainer);
    
    // 添加动画样式
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
        @keyframes slideUp {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        @keyframes slideDown {
            from { transform: translateY(0); opacity: 1; }
            to { transform: translateY(20px); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// 平滑滚动功能
scrollLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = link.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // 考虑导航栏高度
                behavior: 'smooth'
            });
        }
    });
});

// 滚动时添加导航栏样式变化
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.backgroundColor = 'rgba(51, 51, 51, 0.9)';
        nav.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    } else {
        nav.style.backgroundColor = '#333';
        nav.style.boxShadow = 'none';
    }
});

// 页面加载动画
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// 图片加载失败处理
const images = document.querySelectorAll('img');
images.forEach(img => {
    img.addEventListener('error', function() {
        // 设置默认图片或隐藏图片
        this.src = 'https://via.placeholder.com/300x200?text=Image+Not+Available';
    });
});

// 简单的返回顶部按钮
const backToTopButton = document.createElement('button');
backToTopButton.textContent = '↑';
backToTopButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background-color: #f39c12;
    color: white;
    border: none;
    font-size: 24px;
    cursor: pointer;
    opacity: 0;
    transition: opacity 0.3s;
    z-index: 999;
    display: flex;
    align-items: center;
    justify-content: center;
`;

document.body.appendChild(backToTopButton);

// 显示/隐藏返回顶部按钮
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopButton.style.opacity = '1';
    } else {
        backToTopButton.style.opacity = '0';
    }
});

// 返回顶部功能
backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// 添加CSS样式
const globalStyle = document.createElement('style');
globalStyle.textContent = `
    /* 汉堡菜单动画 */
    .rotate-up {
        transform: rotate(-45deg) translate(-5px, 6px);
    }
    .hide {
        opacity: 0;
    }
    .rotate-down {
        transform: rotate(45deg) translate(-5px, -6px);
    }
    
    /* 页面加载动画 */
    body {
        opacity: 0;
        transition: opacity 0.5s ease-in-out;
    }
    body.loaded {
        opacity: 1;
    }
    
    /* 返回顶部按钮悬停效果 */
    button:hover {
        background-color: #e67e22 !important;
    }
`;

document.head.appendChild(globalStyle);

// 初始化语言
document.addEventListener('DOMContentLoaded', initLanguage);

// 主题切换功能
function initTheme() {
    const savedTheme = localStorage.getItem('preferredTheme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    } else if (savedTheme === 'light') {
        document.body.classList.remove('dark-mode');
    } else {
        // 检测系统主题偏好
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.body.classList.add('dark-mode');
        }
    }
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('preferredTheme', isDarkMode ? 'dark' : 'light');
}

// 主题切换事件监听
themeToggle.addEventListener('click', toggleTheme);

// 监听系统主题变化
if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('preferredTheme')) {
            if (e.matches) {
                document.body.classList.add('dark-mode');
            } else {
                document.body.classList.remove('dark-mode');
            }
        }
    });
}

// 初始化主题
document.addEventListener('DOMContentLoaded', initTheme);