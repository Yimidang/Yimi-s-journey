document.addEventListener('DOMContentLoaded', function() {
    const uploadZone = document.getElementById('upload-zone');
    const fileInput = document.getElementById('file-input');
    const worksGrid = document.getElementById('works-grid');
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.querySelector('.modal-close');
    const contactForm = document.getElementById('contact-form');
    const langSwitch = document.getElementById('langSwitch');

    let mediaItems = JSON.parse(localStorage.getItem('portfolioMedia')) || [];
    let currentLang = localStorage.getItem('language') || 'en';

    const translations = {
        en: {
            nav: {
                coreCompetencies: 'Core Competencies',
                projects: 'Projects',
                skills: 'Skills',
                contact: 'Contact'
            },
            hero: {
                title: 'I am <span class="highlight">Yimi</span> Next-Level HR x AI.',
                description: 'I CAN offer help By building a digital and intelligent human resources working method to face the uncertainties of the BANI environment together.',
                contactMe: 'Contact Me',
                downloadCV: 'Download CV',
                yearsExperience: 'Years of Experience',
                projectsCompleted: 'Projects Completed',
                hrFullFunction: 'HR full function experiences'
            },
            services: {
                title: 'Core Competencies',
                description: 'My key strengths and expertise in human resources management and digital transformation.',
                digital: {
                    title: 'Digital Transformation & AI Application',
                    desc: 'Built Power Platform projects (Power BI/Power Automate) and Copilot AI agent from scratch, with deep HR Tech background.'
                },
                asiaPacific: {
                    title: 'Asia-Pacific Cross-border Management',
                    desc: 'Experienced in multi-country HR process optimization, system implementation, and data compliance management.'
                },
                talent: {
                    title: 'Full-cycle Talent Management',
                    desc: 'Covering recruitment, performance management, employee engagement, and corporate culture development.'
                },
                project: {
                    title: 'Project Management & Process Optimization',
                    desc: 'Expert in building training systems from scratch, payroll vendor management processes, and optimizing complex HR administrative workflows.'
                }
            },
            skills: {
                title: 'HR Core Skills',
                description: 'Comprehensive expertise across all six core human resources management modules.',
                hrPlanning: 'HR Planning',
                recruitment: 'Recruitment & Staffing',
                training: 'Training & Development',
                performance: 'Performance Management',
                compensation: 'Compensation & Benefits',
                employeeRelations: 'Employee Relations'
            },
            works: {
                title: 'Featured Projects',
                description: 'Explore my latest projects. Each project demonstrates my commitment to creating innovative and user-friendly digital solutions.',
                upload: 'Click or drag to upload images/videos'
            },
            testimonials: {
                title: 'Client Testimonials',
                description: "Don't just take my word for it. Here's what my clients have to say about their experiences working with me.",
                quote1: '"Working with Yimi was an absolute pleasure. her attention to detail and creative solutions made our project a success."',
                quote2: '"Exceptional work! Yimi delivered beyond our expectations and was always responsive to her work."'
            },
            contact: {
                title: "Let's Get In Touch",
                description: "Have a project in mind or want to discuss potential opportunities? I'm just a message away.",
                phone: 'Phone',
                email: 'Email'
            },
            form: {
                firstName: 'First Name',
                lastName: 'Last Name',
                email: 'Email',
                message: 'Message',
                send: 'Send Message'
            },
            footer: {
                tagline: 'HR Professional specialized in digital transformation and AI application.',
                company: 'Company',
                about: 'About',
                blog: 'Blog',
                contact: 'Contact',
                services: 'Services',
                hrConsulting: 'HR Consulting',
                digitalTransformation: 'Digital Transformation',
                training: 'Training',
                contactUs: 'Contact Us'
            }
        },
        zh: {
            nav: {
                coreCompetencies: '核心竞争力',
                projects: '项目展示',
                skills: '专业技能',
                contact: '联系方式'
            },
            hero: {
                title: '我是 <span class="highlight">Yimi</span> 新一代HR x AI专家',
                description: '通过构建数字化和智能化的人力资源工作方法，共同应对BANI环境的不确定性。',
                contactMe: '联系我',
                downloadCV: '下载简历',
                yearsExperience: '年工作经验',
                projectsCompleted: '完成项目',
                hrFullFunction: 'HR全模块经验'
            },
            services: {
                title: '核心竞争力',
                description: '我在人力资源管理和数字化转型领域的关键优势和专业特长。',
                digital: {
                    title: '数字化转型与AI应用',
                    desc: '从零搭建Power Platform项目(Power BI/Power Automate)及Copilot AI agent，具备深厚的HR Tech背景。'
                },
                asiaPacific: {
                    title: '亚太区跨境管理',
                    desc: '具备多国人力资源流程优化、系统上线及数据合规管理经验。'
                },
                talent: {
                    title: '人才管理全周期',
                    desc: '覆盖招聘、绩效考核、敬业度提升及企业文化建设。'
                },
                project: {
                    title: '项目管理与流程优化',
                    desc: '擅长从0到1构建培训体系、薪资供应商管理流程、优化复杂的人事行政流程。'
                }
            },
            skills: {
                title: 'HR核心技能',
                description: '全面掌握人力资源六大核心模块的专业技能。',
                hrPlanning: '人力资源规划',
                recruitment: '招聘与配置',
                training: '培训与开发',
                performance: '绩效管理',
                compensation: '薪酬福利管理',
                employeeRelations: '员工关系'
            },
            works: {
                title: '项目展示',
                description: '探索我最新的项目。每个项目都展示了我在创建创新和用户友好数字解决方案方面的承诺。',
                upload: '点击或拖拽上传图片/视频'
            },
            testimonials: {
                title: '客户评价',
                description: '不要只听我说，看看客户对我的工作体验的评价。',
                quote1: '"与Yimi合作非常愉快。她对细节的关注和创造性的解决方案使我们的项目取得了成功。"',
                quote2: '"出色的工作！Yimi的交付超出了我们的期望，对工作总是很负责。"'
            },
            contact: {
                title: '联系我',
                description: '有项目想法或想讨论潜在机会？我随时待命。',
                phone: '电话',
                email: '邮箱'
            },
            form: {
                firstName: '名',
                lastName: '姓',
                email: '邮箱',
                message: '留言',
                send: '发送消息'
            },
            footer: {
                tagline: '专注于数字化转型和AI应用的HR专业人士。',
                company: '公司',
                about: '关于',
                blog: '博客',
                contact: '联系',
                services: '服务',
                hrConsulting: 'HR咨询',
                digitalTransformation: '数字化转型',
                training: '培训',
                contactUs: '联系我们'
            }
        }
    };

    init();

    function init() {
        renderMedia();
        setupUpload();
        setupModal();
        setupForm();
        setupSmoothScroll();
        setupNavbar();
        setupLanguageSwitch();
        updateLanguage();
    }

    function setupLanguageSwitch() {
        langSwitch.addEventListener('click', () => {
            currentLang = currentLang === 'en' ? 'zh' : 'en';
            localStorage.setItem('language', currentLang);
            updateLanguage();
        });
    }

    function updateLanguage() {
        langSwitch.textContent = currentLang === 'en' ? '中文' : 'English';
        
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const keys = key.split('.');
            let value = translations[currentLang];
            
            for (const k of keys) {
                value = value[k];
            }
            
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = value;
            } else {
                element.innerHTML = value;
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            const keys = key.split('.');
            let value = translations[currentLang];
            
            for (const k of keys) {
                value = value[k];
            }
            
            element.placeholder = value;
        });
    }

    function setupUpload() {
        uploadZone.addEventListener('click', () => fileInput.click());

        uploadZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadZone.classList.add('drag-over');
        });

        uploadZone.addEventListener('dragleave', () => {
            uploadZone.classList.remove('drag-over');
        });

        uploadZone.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadZone.classList.remove('drag-over');
            handleFiles(e.dataTransfer.files);
        });

        fileInput.addEventListener('change', (e) => {
            handleFiles(e.target.files);
        });
    }

    function handleFiles(files) {
        Array.from(files).forEach(file => {
            if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const item = {
                        id: Date.now() + Math.random(),
                        type: file.type.startsWith('image/') ? 'image' : 'video',
                        src: e.target.result,
                        name: file.name
                    };
                    mediaItems.push(item);
                    saveMedia();
                    renderMedia();
                };
                reader.readAsDataURL(file);
            }
        });
    }

    function renderMedia() {
        worksGrid.innerHTML = '';
        mediaItems.forEach((item, index) => {
            const workItem = document.createElement('div');
            workItem.className = 'work-item';
            workItem.style.opacity = '0';
            workItem.style.transform = 'translateY(20px)';
            workItem.style.transition = `all 0.5s ease ${index * 0.1}s`;

            let mediaElement;
            if (item.type === 'image') {
                mediaElement = document.createElement('img');
                mediaElement.src = item.src;
                mediaElement.alt = item.name;
            } else {
                mediaElement = document.createElement('video');
                mediaElement.src = item.src;
                mediaElement.muted = true;
                mediaElement.preload = 'metadata';
            }

            const overlay = document.createElement('div');
            overlay.className = 'work-overlay';

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
            `;
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                deleteMedia(item.id);
            });

            overlay.appendChild(deleteBtn);
            workItem.appendChild(mediaElement);
            workItem.appendChild(overlay);

            mediaElement.addEventListener('click', () => openModal(item));

            worksGrid.appendChild(workItem);

            setTimeout(() => {
                workItem.style.opacity = '1';
                workItem.style.transform = 'translateY(0)';
            }, 50);
        });
    }

    function deleteMedia(id) {
        mediaItems = mediaItems.filter(item => item.id !== id);
        saveMedia();
        renderMedia();
    }

    function saveMedia() {
        localStorage.setItem('portfolioMedia', JSON.stringify(mediaItems));
    }

    function setupModal() {
        modalClose.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
        });
    }

    function openModal(item) {
        modalBody.innerHTML = '';
        let element;
        if (item.type === 'image') {
            element = document.createElement('img');
            element.src = item.src;
        } else {
            element = document.createElement('video');
            element.src = item.src;
            element.controls = true;
            element.autoplay = true;
        }
        modalBody.appendChild(element);
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('active');
        const video = modalBody.querySelector('video');
        if (video) video.pause();
        document.body.style.overflow = '';
    }

    function setupForm() {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = currentLang === 'en' ? 'Sending...' : '发送中...';
            btn.disabled = true;

            setTimeout(() => {
                alert(currentLang === 'en' ? 'Thank you for your message! I will get back to you soon.' : '感谢您的留言！我会尽快回复您。');
                contactForm.reset();
                btn.textContent = originalText;
                btn.disabled = false;
            }, 1000);
        });
    }

    function setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offset = 80;
                    const position = target.offsetTop - offset;
                    window.scrollTo({
                        top: position,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    function setupNavbar() {
        const navbar = document.querySelector('.navbar');
        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            if (currentScroll > lastScroll && currentScroll > 100) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
            lastScroll = currentScroll;
        });

        navbar.style.transition = 'transform 0.3s ease';
    }
});
