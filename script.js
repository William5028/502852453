document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const pages = document.querySelectorAll('.page');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const workCards = document.querySelectorAll('.work-card');
    const contactForm = document.getElementById('contactForm');
    const workModal = document.getElementById('workModal');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');

    const workData = [
        {
            id: 1,
            title: '企业品牌升级',
            category: '品牌设计',
            theme: '品牌VI · Logo设计 · 视觉识别',
            image: 'images/zuopin-neirong-1.jpg',
            display: '品牌全案设计，包含标志、标准色、标准字体及应用规范',
            description: '本次品牌升级项目涵盖了企业标志设计、视觉识别系统规范、应用物料设计等多个方面。通过深入了解企业核心价值观和目标受众，打造了一套现代、专业且具有辨识度的品牌形象。',
            designIdea: '以企业核心业务为出发点，采用简洁现代的设计语言，通过几何图形构建品牌视觉体系，传达专业、可信、创新的品牌调性。色彩上选择稳重的蓝色系作为主色调，搭配活力橙色作为点缀。'
        },
        {
            id: 2,
            title: '电商APP设计',
            category: 'UI设计',
            theme: '用户体验 · 交互设计 · 界面设计',
            image: 'images/zuopin-neirong-2.jpg',
            display: '移动端电商应用，包含首页、商品列表、详情页、购物车等核心模块',
            description: '该电商APP设计项目注重用户体验，通过简洁直观的界面设计和流畅的交互体验，提升用户购物转化率。设计涵盖了首页、商品详情页、购物车、订单管理等核心模块。',
            designIdea: '采用卡片式设计风格，突出商品展示。通过合理的信息层级和视觉引导，帮助用户快速找到所需商品。交互上注重微动画效果，提升整体体验感。'
        },
        {
            id: 3,
            title: '活动海报系列',
            category: '平面设计',
            theme: '视觉创意 · 活动宣传 · 海报设计',
            image: 'images/zuopin-neirong-3.jpg',
            display: '年度文化活动系列海报，包含主视觉及衍生物料',
            description: '为文化机构年度活动设计的系列海报，采用现代简约风格，通过大胆的色彩搭配和创意构图，有效吸引目标受众的注意力，提升活动参与度。',
            designIdea: '以活动主题为核心，运用抽象几何图形和渐变色彩营造视觉冲击力。版式上打破传统布局，采用非对称设计，增强视觉张力和现代感。'
        },
        {
            id: 4,
            title: '化妆品包装',
            category: '包装设计',
            theme: '产品造型 · 品牌调性 · 包装结构',
            image: 'images/zuopin-neirong-4.jpg',
            display: '高端化妆品系列包装，包含瓶身设计及外盒包装',
            description: '高端化妆品包装设计，注重细节和质感表现。通过精致的工艺和优雅的视觉设计，传达产品的高端品质感，增强品牌溢价能力。',
            designIdea: '采用极简设计风格，以优雅的曲线和纯净的色彩传达产品的高端定位。材质上选择磨砂玻璃和烫金工艺，提升产品的触感和视觉质感。'
        },
        {
            id: 5,
            title: '企业官网改版',
            category: '网页设计',
            theme: '响应式 · 品牌展示 · 用户体验',
            image: 'images/zuopin-neirong-5.jpg',
            display: '金融企业官方网站，包含首页、产品介绍、关于我们等页面',
            description: '企业官网改版项目，采用现代化设计语言，打造专业、可信的品牌形象。网站采用响应式设计，确保在各种设备上都有良好的浏览体验。',
            designIdea: '以金融行业特性为基础，采用稳重的蓝色主调。通过模块化设计提升内容可读性，优化信息架构，让用户能够快速找到所需信息。'
        },
        {
            id: 6,
            title: 'AI视频创作',
            category: 'AI视频',
            theme: 'AI生成 · 视频内容 · 创意表达',
            image: 'images/zuopin-neirong-6.jpg',
            display: 'AI生成视频内容，应用于品牌宣传及社交媒体',
            description: '利用AI技术生成的创意视频内容，结合品牌调性打造独特的视觉体验。视频内容生动有趣，能够有效吸引用户注意力，提升品牌曝光度。',
            designIdea: '探索AI创作的无限可能，将品牌元素与AI生成技术相结合。通过参数调优和创意指导，让AI成为创意表达的新工具，创造出独特而引人入胜的视频内容。',
            isVideo: true,
            videos: [
                {
                    src: 'images/video-1.mp4',
                    description: '品牌宣传视频 - 利用AI技术生成的动态视觉内容，展现品牌年轻活力',
                    background: '创作背景：为品牌周年庆活动制作的宣传视频，采用AI生成技术，将品牌元素与动态效果相结合，创造出独特的视觉体验。视频时长30秒，适用于社交媒体传播。'
                },
                {
                    src: 'images/video-2.mp4',
                    description: '产品展示视频 - AI驱动的产品演示，突出产品核心卖点',
                    background: '创作背景：针对新产品发布制作的演示视频，通过AI技术将产品功能可视化，让用户更直观地了解产品特点。视频时长45秒，适用于官网和电商平台。'
                }
            ]
        }
    ];

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });

    const navigateTo = (sectionId) => {
        pages.forEach(page => {
            page.classList.remove('active');
        });
        
        const targetPage = document.getElementById(sectionId);
        if (targetPage) {
            targetPage.classList.add('active');
        }

        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        const activeNavLink = document.querySelector(`a[href="#${sectionId}"]`);
        if (activeNavLink) {
            activeNavLink.classList.add('active');
        }

        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');

        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('href').substring(1);
            navigateTo(sectionId);
        });
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('href').substring(1);
            navigateTo(sectionId);
        });
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            
            workCards.forEach(card => {
                card.classList.add('hidden');
                card.classList.remove('visible');
            });

            setTimeout(() => {
                workCards.forEach(card => {
                    if (filter === 'all' || card.getAttribute('data-category') === filter) {
                        card.classList.remove('hidden');
                        setTimeout(() => {
                            card.classList.add('visible');
                        }, 50);
                    }
                });
            }, 300);
        });
    });

    const openModal = (workId) => {
        const work = workData.find(w => w.id === parseInt(workId));
        if (work) {
            const detailImageContainer = document.getElementById('detailImageContainer');
            const detailImage = document.getElementById('detailImage');
            
            if (work.isVideo && work.videos) {
                detailImageContainer.innerHTML = '';
                work.videos.forEach((video, index) => {
                    const videoWrapper = document.createElement('div');
                    videoWrapper.className = 'video-wrapper';
                    
                    const videoElement = document.createElement('video');
                    videoElement.src = video.src;
                    videoElement.controls = true;
                    videoElement.autoplay = false;
                    videoElement.loop = true;
                    
                    const videoDescription = document.createElement('div');
                    videoDescription.className = 'video-description';
                    videoDescription.innerHTML = `
                        <p class="video-desc-text">${video.description}</p>
                        <p class="video-background">${video.background}</p>
                    `;
                    
                    videoWrapper.appendChild(videoElement);
                    videoWrapper.appendChild(videoDescription);
                    detailImageContainer.appendChild(videoWrapper);
                });
            } else {
                detailImageContainer.innerHTML = '';
                const img = document.createElement('img');
                img.id = 'detailImage';
                img.src = work.image;
                img.alt = '作品详情';
                detailImageContainer.appendChild(img);
            }
            
            document.getElementById('detailTitle').textContent = work.title;
            document.getElementById('detailTheme').textContent = work.theme;
            document.getElementById('detailCategory').textContent = work.category;
            document.getElementById('detailDisplay').textContent = work.display;
            document.getElementById('detailDescription').textContent = work.description;
            document.getElementById('detailCategoryText').textContent = work.category;
            document.getElementById('detailDesignIdea').textContent = work.designIdea;
            
            workModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };

    const closeModal = () => {
        workModal.classList.remove('active');
        document.body.style.overflow = '';
    };

    workCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            const workId = card.getAttribute('data-work-id');
            window.location.href = `work-detail.html?id=${workId}`;
        });
    });

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && workModal.classList.contains('active')) {
            closeModal();
        }
    });

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            console.log('Form submitted:', { name, email, subject, message });
            
            alert('感谢您的留言！我会尽快回复您。');
            
            contactForm.reset();
        });
    }

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.hero-text, .stat-card, .work-card, .timeline-item, .skill-card, .contact-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(30, 136, 229, 0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });

    const handleHashChange = () => {
        const hash = window.location.hash;
        if (hash) {
            const sectionId = hash.substring(1);
            navigateTo(sectionId);
        } else {
            navigateTo('home');
        }
    };

    window.addEventListener('hashchange', handleHashChange);

    if (!window.location.hash) {
        window.location.hash = '#home';
    } else {
        handleHashChange();
    }
});