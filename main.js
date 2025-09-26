// 获取DOM元素
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const contactForm = document.getElementById('contact-form');
const navItems = document.querySelectorAll('.nav-links a');
const scrollLinks = document.querySelectorAll('a[href^="#"]');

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
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // 获取表单数据
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // 简单的表单验证
    if (!name || !email || !message) {
        alert('请填写所有必填字段');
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
    title.textContent = '提交成功！';
    title.style.fontSize = '24px';
    title.style.marginBottom = '10px';
    title.style.color = '#333';
    
    const message = document.createElement('p');
    message.textContent = '感谢您的留言！我会尽快回复您。';
    message.style.fontSize = '16px';
    message.style.color = '#666';
    message.style.marginBottom = '20px';
    
    // 创建关闭按钮
    const closeButton = document.createElement('button');
    closeButton.textContent = '关闭';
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