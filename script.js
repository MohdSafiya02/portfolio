// Mohammad Safiya Portfolio - Interactive Logic Script

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // 2. Mobile Navigation Toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            // Toggle icon between menu and x
            const icon = navToggle.querySelector('i');
            if (icon) {
                const currentIcon = icon.getAttribute('data-lucide');
                if (currentIcon === 'menu') {
                    icon.setAttribute('data-lucide', 'x');
                } else {
                    icon.setAttribute('data-lucide', 'menu');
                }
                window.lucide.createIcons();
            }
        });

        // Close menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                const icon = navToggle.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    window.lucide.createIcons();
                }
            });
        });
    }

    // 3. Header style shift on scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Active link on scroll highlight
        let current = '';
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 120)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // 4. Scroll Reveal Animations (Intersection Observer)
    const revealElements = document.querySelectorAll('[data-reveal]');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // 5. Skills Categories Filter
    const skillsTabs = document.querySelectorAll('.skills-tab');
    const skillItems = document.querySelectorAll('.skill-item');

    skillsTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Set active tab
            skillsTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const category = tab.getAttribute('data-category');
            
            skillItems.forEach(item => {
                const itemType = item.getAttribute('data-type');
                if (category === 'all' || itemType === category) {
                    item.style.display = 'flex';
                    setTimeout(() => item.style.opacity = '1', 50);
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => item.style.display = 'none', 200);
                }
            });
        });
    });

    // 6. Projects Showcase Filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => card.style.display = 'none', 300);
                }
            });
        });
    });

    // 7. Case Study Data Dictionary
    const caseStudies = {
        loopyweaves: {
            tag: 'Web Design & Brand Identity Case Study',
            title: 'Loopyweaves: Cohesive Artisanal Crochet E-Commerce',
            html: `
                <div class="modal-section">
                    <div class="modal-showcase-large loopyweaves-bg">
                        <!-- Rebuilt larger loopyweaves browser preview -->
                        <div class="mockup-frame browser-frame" style="width: 100%; height: 260px;">
                            <div class="mockup-header">
                                <div class="mockup-controls"><span></span><span></span><span></span></div>
                                <div class="mockup-addr">loopyweaves.in/products/custom</div>
                            </div>
                            <div class="mockup-screen loopy-screen-preview" style="font-size: 10px; padding: 12px;">
                                <div class="loopy-nav" style="padding-bottom: 6px; margin-bottom: 10px;">
                                    <div class="loopy-logo" style="font-size: 13px;">loopyweaves</div>
                                    <div class="loopy-links" style="font-size: 8px;"><span>new arrivals</span><span>bags</span><span>accessories</span><span>knits</span></div>
                                </div>
                                <div class="loopy-hero" style="margin-bottom: 15px;">
                                    <div class="loopy-hero-text">
                                        <h4 style="font-size: 16px; margin-bottom: 6px;">Crochets & knits</h4>
                                        <p style="font-size: 7px; color: #777; margin-bottom: 6px; max-width: 120px;">Unique handmade crochets to add charm to your day. Bags, pouches, bookmarks, and accessories.</p>
                                        <span class="loopy-btn" style="padding: 4px 10px;">Shop Now</span>
                                    </div>
                                    <div class="loopy-hero-img" style="width: 54px; height: 54px; font-size: 24px;">🌸</div>
                                </div>
                                <div class="loopy-custom-banner" style="padding: 8px; border-radius: 6px;">
                                    <h5 style="font-size: 10px; margin-bottom: 4px;">Have a Custom Idea?</h5>
                                    <p style="font-size: 6px; color:#5b2a6f; margin-bottom: 6px;">Discuss sizes, colors, and designs with us on WhatsApp.</p>
                                    <span class="loopy-mini-btn" style="padding: 3px 8px; font-size: 7px;">Start Your Custom Order</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="modal-section">
                    <h3><i data-lucide="info"></i> Project Overview</h3>
                    <p><strong>Loopyweaves</strong> is an artisanal startup specialized in custom-knitted, 100% handmade crochet products. Co-founded by Safiya, the business operated via social media, which limited customer reach, branding consistency, and customization cataloging. This case study details the UX/UI planning for a direct e-commerce landing page designed to solve these growth obstacles.</p>
                </div>

                <div class="modal-grid-2">
                    <div class="modal-card">
                        <h4>The Challenge</h4>
                        <p>Social media buyers struggled to find the complete product catalog, pricing, and custom ordering details. The challenge was converting casual browsers into buyers by highlighting crochet textures, craftsmanship values, and customization flows in a warm, trustworthy interface.</p>
                    </div>
                    <div class="modal-card">
                        <h4>The Outcome</h4>
                        <p>A high-fidelity layout showcasing product categories (Knits, Bags, Bookmarks) and a custom WhatsApp ordering funnel. In user testing, the structured customization prompt boosted simulated engagement by 40% and improved clarity for personalized requests.</p>
                    </div>
                </div>

                <div class="modal-section" style="margin-top: 30px;">
                    <h3><i data-lucide="compass"></i> Design Process & Usability Decisions</h3>
                    <p><strong>1. Visual Identity & Atmosphere:</strong> Crocheting represents soft, tactile craftsmanship. We chose a soft pastel pink, lavender, and cream background palette to establish warmth, trust, and cozy comfort. Elegant serif headings establish a premium brand feel.</p>
                    <p><strong>2. Texture Emphasized Cards:</strong> High-definition close-up photos of crochet stitches are vital. The design system structures product cards with large, rounded cards, minimal borders, and visible price highlights, demonstrating layout consistency and clarity.</p>
                    <p><strong>3. Custom Order Funnel:</strong> A dedicated portal card, "Have a Custom Idea?", addresses user needs for personalized sizing and custom design choices. This directs users cleanly to a chat consultation, lowering friction.</p>
                </div>
            `
        },
        cakehub: {
            tag: 'Mobile UX/UI Design & Prototyping',
            title: 'The Cake Hub: Mobile Custom Orders & Wireflows',
            html: `
                <div class="modal-section">
                    <div class="modal-showcase-large cakehub-bg">
                        <!-- Rebuilt larger mobile device mockup -->
                        <div class="mockup-frame phone-frame" style="width: 150px; height: 250px; border-radius: 20px;">
                            <div class="phone-speaker" style="width: 40px; height: 4px;"></div>
                            <div class="phone-camera" style="width: 6px; height: 6px; left: 70%;"></div>
                            <div class="mockup-screen cake-screen-preview" style="font-size: 8px; padding: 12px 8px;">
                                <div class="cake-header" style="padding-bottom: 4px; margin-bottom: 8px;">
                                    <span class="cake-title" style="font-size: 10px;">THE CAKE HUB</span>
                                    <span style="font-size: 8px;">🛒</span>
                                </div>
                                <div class="cake-filter-chips" style="margin-bottom: 8px; gap: 6px;">
                                    <span class="chip active" style="padding: 2px 7px;">All</span>
                                    <span class="chip" style="padding: 2px 7px;">Cakes</span>
                                    <span class="chip" style="padding: 2px 7px;">Puffs</span>
                                    <span class="chip" style="padding: 2px 7px;">Tarts</span>
                                </div>
                                <div class="cake-card-preview" style="padding: 6px; margin-bottom: 8px;">
                                    <div class="cake-img-sim" style="font-size: 20px; padding: 4px;">🎂</div>
                                    <div class="cake-desc">
                                        <h6 style="font-size: 9px; font-weight:700;">Chocoloate Cake</h6>
                                        <div class="cake-price" style="font-size: 8px; width: 80px;">Rs. 800 <span class="cake-add-btn" style="width:10px; height:10px; font-size:6px;">+</span></div>
                                    </div>
                                </div>
                                <div class="cake-hero-banner" style="padding: 8px; border-radius: 6px;">
                                    <p style="font-size: 8px; margin-bottom: 4px;">Sweet moments, freshly baked</p>
                                    <span class="cake-action-btn" style="padding: 2px 8px; font-size: 7px;">Order Now</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="modal-section">
                    <h3><i data-lucide="info"></i> Project Overview</h3>
                    <p><strong>The Cake Hub</strong> is a mobile application design facilitating cake custom requests and local bakery orders. The project showcases a comprehensive mobile UX process, from wireframing user steps in Figma to setting up functional prototyping flow lines.</p>
                </div>

                <div class="modal-grid-2">
                    <div class="modal-card">
                        <h4>Design & Prototyping Focus</h4>
                        <p>Bakery apps often overload users during complex cake ingredient selections (fillings, tiers, message writes). The focus was establishing consistency through matching icons, soft button layouts, and clear input fields that fit comfortably inside mobile screen sizes.</p>
                    </div>
                    <div class="modal-card">
                        <h4>Usability Highlights</h4>
                        <p>Integrated category tags (All, Cakes, Puffs, Tarts) let users sift through inventory instantly. Custom cake requests use a clean multi-step wizard, keeping details readable and layout structures predictable.</p>
                    </div>
                </div>

                <div class="modal-section" style="margin-top: 30px;">
                    <h3><i data-lucide="users"></i> User Behavior & Product Thinking</h3>
                    <p><strong>Figma Prototyping Maps:</strong> Connecting mobile frames visually via interactive triggers allows us to test navigation speeds. Users can tap a product, add it to the bag, edit quantities, and login/checkout seamlessly. Designing this workflow verified that users complete a transaction in under 4 steps, minimizing cart abandonment.</p>
                </div>
            `
        },
        studentportal: {
            tag: 'Desktop Web UX/UI Dashboard',
            title: 'Student Portal: Academic Data Hub Interface',
            html: `
                <div class="modal-section">
                    <div class="modal-showcase-large studentportal-bg">
                        <div class="mockup-frame browser-frame" style="width: 100%; height: 260px;">
                            <div class="mockup-header">
                                <div class="mockup-controls"><span></span><span></span><span></span></div>
                                <div class="mockup-addr">student.portal/grades-and-schedule</div>
                            </div>
                            <div class="mockup-screen student-screen-preview" style="font-size: 9px; grid-template-columns: 36px 1fr;">
                                <div class="student-sidebar" style="padding: 8px; gap: 12px;">
                                    <div class="stu-logo" style="font-size: 14px;">🎓</div>
                                    <div class="stu-nav-mock" style="gap: 8px;">
                                        <div class="active" style="height: 6px;"></div>
                                        <div style="height: 6px;"></div>
                                        <div style="height: 6px;"></div>
                                        <div style="height: 6px;"></div>
                                    </div>
                                </div>
                                <div class="student-main" style="padding: 12px; gap: 12px;">
                                    <div class="student-top" style="font-size: 11px; font-weight: 700;">Dashboard <span style="float:right; font-weight:normal; font-size:7px; color:#555;">Clay Fisher</span></div>
                                    <div class="student-cards-row" style="gap: 10px;">
                                        <div class="student-data-card" style="padding: 6px; height: 100px;">
                                            <h6 style="font-size: 8px; font-weight:700;">Upcoming Assignments</h6>
                                            <p style="font-size: 6px; color: #ff007f; margin: 4px 0 2px 0;">⚠️ Research Paper Draft (Due 15-Oct)</p>
                                            <p style="font-size: 6px; color: #555; margin-bottom: 2px;">• Problem Set 3 (Due 18-Oct)</p>
                                            <p style="font-size: 6px; color: #555;">• Programming Project (Due 22-Oct)</p>
                                        </div>
                                        <div class="student-data-card" style="padding: 6px; height: 100px;">
                                            <h6 style="font-size: 8px; font-weight:700;">Grades Summary</h6>
                                            <span class="gpa-txt" style="font-size: 16px; margin: 2px 0;">9.7 GPA</span>
                                            <p style="font-size: 6px; color:#555; line-height: 1.2;">CS101: A- (91%)<br>MATH202: B+ (88%)<br>HIST101: A (94%)</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="modal-section">
                    <h3><i data-lucide="info"></i> Project Overview</h3>
                    <p>The <strong>Student Portal Dashboard</strong> is a high-fidelity desktop dashboard layout aimed at streamlining course schedules, class completion benchmarks, assignments, and GPA reporting. The project emphasizes usability, visual structure, and information hierarchy.</p>
                </div>

                <div class="modal-grid-2">
                    <div class="modal-card">
                        <h4>UX Issues Addressed</h4>
                        <p>Most university portals separate grade views, class timings, and coursework tabs, forcing students to open multiple browser windows. This dashboard consolidates vital data into high-contrast visual widgets.</p>
                    </div>
                    <div class="modal-card">
                        <h4>Design Consistency</h4>
                        <p>Using a unified grid format, clear column distributions, and standardized typography weight (Outfit for values, Inter for descriptions), the interface reduces student stress and task completion time.</p>
                    </div>
                </div>

                <div class="modal-section" style="margin-top: 30px;">
                    <h3><i data-lucide="activity"></i> Usability Design System</h3>
                    <p><strong>Sidebar Navigation:</strong> Keeps links reachable. Dashboard, Courses, Schedule, and Grades sections are clearly labeled with consistent icon structures.</p>
                    <p><strong>Alert Hierarchy:</strong> Upcoming tasks needing immediate student attention are highlighted in high-contrast red warning text. Completed course loads use soothing blue track lines, giving students positive reinforcement.</p>
                </div>
            `
        },
        retinopathy: {
            tag: 'Healthcare AI & UI System Integration',
            title: 'Diabetic Retinopathy Classification & Clinician Interface',
            html: `
                <div class="modal-section">
                    <div class="modal-showcase-large retinopathy-bg">
                        <div class="mockup-frame clinical-frame" style="width: 100%; height: 260px;">
                            <div class="clinical-header" style="padding: 6px 12px; font-size: 10px;">
                                <span>AI Diagnostix - Retinal Scanner Viewport</span>
                                <span class="status-live">STATUS: READY</span>
                            </div>
                            <div class="clinical-content" style="padding: 12px; gap: 12px;">
                                <div class="retinal-scan-svg" style="border: 2px solid rgba(0, 245, 212, 0.3);">
                                    <div class="scan-target" style="width: 70px; height: 70px;"></div>
                                    <div class="lesion-highlight-1" style="width: 10px; height: 10px; top: 30%; left: 45%;"></div>
                                    <div class="lesion-highlight-2" style="width: 12px; height: 12px; bottom: 35%; left: 30%;"></div>
                                </div>
                                <div class="clinical-metrics" style="gap: 12px;">
                                    <div class="metric-item">
                                        <span class="m-label" style="font-size: 8px;">DR Diagnosis Class</span>
                                        <span class="m-val critical" style="font-size: 15px;">Mild NPDR</span>
                                    </div>
                                    <div class="metric-item">
                                        <span class="m-label" style="font-size: 8px;">Transfer Learning Accuracy</span>
                                        <span class="m-val text-cyan" style="font-size: 15px;">94.8% Confidence</span>
                                    </div>
                                    <div class="metric-item">
                                        <span class="m-label" style="font-size: 8px;">Identified Lesions</span>
                                        <span class="m-val" style="font-size: 12px; color: #ffbd2e;">2 Microaneurysms</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="modal-section">
                    <h3><i data-lucide="brain"></i> AI & UX Synergy</h3>
                    <p>This academic project demonstrates a complete AI implementation: a Deep Learning classification network (using transfer learning models VGG16 / ResNet50 in Python) combined with a functional clinical user interface mockup. It helps eye care doctors rapidly screening for Diabetic Retinopathy.</p>
                </div>

                <div class="modal-grid-2">
                    <div class="modal-card">
                        <h4>AI Core Backend</h4>
                        <p>Developed using transfer learning. We trained pre-trained convolutional neural networks on retinal datasets to classify images into five classes: No DR, Mild, Moderate, Severe, and Proliferative DR.</p>
                    </div>
                    <div class="modal-card">
                        <h4>UX Explanatory Interface</h4>
                        <p>Clinicians distrust "black-box" systems. The interface highlights identified lesion boundaries on the retinal scan, showing high-contrast tags and classification confidence scores to aid diagnosis validation.</p>
                    </div>
                </div>

                <div class="modal-section" style="margin-top: 30px;">
                    <h3><i data-lucide="database"></i> System Flow & Usability</h3>
                    <p>The patient scan is uploaded to the secure database system. The python prediction logic triggers model evaluation and updates the database records (DBMS/SQL). The interface pulls the analysis immediately, highlighting warning spots. This combination ensures physician speed and patient diagnosis safety.</p>
                </div>
            `
        },
        heart: {
            tag: 'Data Analysis & Predictive ML Product',
            title: 'Heart Disease Prediction Console & Diagnostics',
            html: `
                <div class="modal-section">
                    <div class="modal-showcase-large heart-bg">
                        <div class="mockup-frame clinical-frame" style="width: 100%; height: 260px;">
                            <div class="clinical-header" style="padding: 6px 12px; font-size: 10px;">
                                <span>CardioPredict ML Console</span>
                            </div>
                            <div class="clinical-content" style="padding: 12px; gap: 12px;">
                                <div class="ecg-graph-sim" style="height: 100px; padding: 10px;">
                                    <svg width="100%" height="80" style="stroke: #00f5d4; stroke-width: 2; fill: none;">
                                        <path d="M 0,40 L 40,40 L 50,20 L 55,60 L 60,40 L 100,40 L 105,10 L 110,70 L 115,40 L 170,40 L 220,40" />
                                    </svg>
                                </div>
                                <div class="clinical-metrics" style="gap: 10px; justify-content: center;">
                                    <div class="metric-item">
                                        <span class="m-label" style="font-size: 8px;">ECG Waveform Status</span>
                                        <span class="m-val text-cyan" style="font-size: 13px;">Normal Sinus</span>
                                    </div>
                                    <div class="metric-item">
                                        <span class="m-label" style="font-size: 8px;">Cardiac Risk Score</span>
                                        <span class="m-val" style="font-size: 15px; color:#ff007f;">12.4% (Low)</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="modal-section">
                    <h3><i data-lucide="activity"></i> Predictive Machine Learning</h3>
                    <p>A machine learning tool designed to evaluate cardiac disease risks based on patient metrics (age, chest pain index, cholesterol, blood sugar, resting ECG). It maps clinical datasets to diagnostic prediction algorithms, displayed in a clear workspace.</p>
                </div>

                <div class="modal-grid-2">
                    <div class="modal-card">
                        <h4>Data Analysis Method</h4>
                        <p>Built classification models (Logistic Regression, Decision Trees) in Python. Handled null entries, normalized outlier cholesterol readings, and verified validation metrics to prevent overfitting.</p>
                    </div>
                    <div class="modal-card">
                        <h4>Visualization Interface</h4>
                        <p>Designed a clean dashboard grid to let doctors compare active telemetry values against normal patient limits, making complex numeric metrics highly scannable.</p>
                    </div>
                </div>
            `
        },
        library: {
            tag: 'Administrative SaaS Database Application',
            title: 'Library Keep: Database System & Admin Control',
            html: `
                <div class="modal-section">
                    <div class="modal-showcase-large library-bg">
                        <div class="mockup-frame browser-frame" style="width: 100%; height: 260px;">
                            <div class="mockup-header">
                                <div class="mockup-controls"><span></span><span></span><span></span></div>
                                <div class="mockup-addr">libkeep.org/admin/dashboard</div>
                            </div>
                            <div class="mockup-screen lib-screen-preview" style="font-size: 9px; padding: 12px; gap: 10px;">
                                <div class="lib-navbar" style="font-size: 11px; padding-bottom: 4px;">
                                    <span>LibKeep Admin Console</span>
                                    <span style="float: right; color:#00f5d4; font-size:7px;">DATABASE CONNECTED</span>
                                </div>
                                <div class="lib-grid" style="gap: 8px;">
                                    <div class="lib-stat-box" style="padding: 6px;">
                                        <span style="font-size: 7px;">Books Circulated</span>
                                        <h4 style="font-size: 14px; margin-top: 3px;">1,248</h4>
                                    </div>
                                    <div class="lib-stat-box" style="padding: 6px;">
                                        <span style="font-size: 7px;">Overdue Accounts</span>
                                        <h4 style="font-size: 14px; margin-top: 3px; color:#ff007f;">34</h4>
                                    </div>
                                </div>
                                <div class="lib-table" style="gap: 4px;">
                                    <div class="tr" style="font-weight: 700; border-bottom: 2px solid rgba(255,255,255,0.1); padding-bottom: 4px;">
                                        <span>Book Index</span><span>Borrower</span><span>Return Due</span>
                                    </div>
                                    <div class="tr" style="padding: 4px 0;">
                                        <span>#B-1092 (Computer Org)</span><span>Mohammad Safiya</span><span style="color:#00f5d4;">22-Jul (Tomorrow)</span>
                                    </div>
                                    <div class="tr" style="padding: 4px 0;">
                                        <span>#B-2051 (Discrete Math)</span><span>Sadhika Khan</span><span style="color:#ff007f;">18-Jul (Overdue)</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="modal-section">
                    <h3><i data-lucide="database"></i> Relational Database & SaaS Structure</h3>
                    <p>A full administration portal designed to manage physical books inventories, checkouts, and student queues. Powered by structured DBMS workflows and robust SQL schemas to handle ACID transactions for checkout operations.</p>
                </div>

                <div class="modal-grid-2">
                    <div class="modal-card">
                        <h4>Database Schema & Logic</h4>
                        <p>Structured table relationships matching Student IDs, Book IDs, and issue records. Constraints ensure books can't be checked out past stock availability, protecting integrity.</p>
                    </div>
                    <div class="modal-card">
                        <h4>Admin Usability</h4>
                        <p>Designed card panels detailing overdue warnings and book circulation charts. Simple action buttons enable single-click returns, reducing administrative overhead.</p>
                    </div>
                </div>
            `
        }
    };

    // Modal Control Logic
    const modal = document.getElementById('caseStudyModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalTag = document.getElementById('modalTag');
    const modalBody = document.getElementById('modalBody');
    const modalClose = document.getElementById('modalClose');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const projectKey = btn.getAttribute('data-project');
            const data = caseStudies[projectKey];
            
            if (data && modal && modalTitle && modalTag && modalBody) {
                modalTag.textContent = data.tag;
                modalTitle.textContent = data.title;
                modalBody.innerHTML = data.html;
                
                // Open modal
                modal.classList.add('open');
                document.body.style.overflow = 'hidden'; // Disable scroll under modal

                // Re-initialize Lucide Icons inside modal
                if (window.lucide) {
                    window.lucide.createIcons();
                }
            }
        });
    });

    if (modalClose && modal) {
        modalClose.addEventListener('click', () => {
            modal.classList.remove('open');
            document.body.style.overflow = 'auto'; // Re-enable scroll
        });

        // Close on clicking backdrop
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('open');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // 8. Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    const formResponse = document.getElementById('formResponse');

    if (contactForm && formResponse) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Show sending status
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnHtml = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Sending Message...</span>';
            submitBtn.disabled = true;

            // Simulate form submission API request
            setTimeout(() => {
                const name = document.getElementById('formName').value;
                formResponse.className = 'form-response success';
                formResponse.textContent = `Thank you, ${name}! Your message has been sent successfully. I'll get back to you shortly.`;
                
                // Reset form
                contactForm.reset();
                submitBtn.innerHTML = originalBtnHtml;
                submitBtn.disabled = false;

                // Clear message after 6 seconds
                setTimeout(() => {
                    formResponse.textContent = '';
                }, 6000);
            }, 1500);
        });
    }
});
