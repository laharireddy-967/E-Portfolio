document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Management (Light / Dark Mode)
    const themeToggleBtn = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'dark';
    
    // Set initial theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    themeToggleBtn.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        let newTheme = theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // 2. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-active');
        // Simple animation/state change for hamburger icon if needed
        const isExpanded = navLinks.classList.contains('mobile-active');
        menuToggle.innerHTML = isExpanded ? '&#x2715;' : '&#x2630;'; // Change between menu icon and X
    });

    // Close mobile menu when a link is clicked
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('mobile-active');
            menuToggle.innerHTML = '&#x2630;';
        });
    });

    // 3. Typing Effect for Hero Section
    const strings = [
        "Undergraduate Student",
        "Data Science Aspirant",
        "Python Developer",
        "Online Tutor"
    ];
    let stringIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingDelay = 100;
    const erasingDelay = 50;
    const newStringDelay = 2000; // Delay between strings
    const typedTextSpan = document.querySelector(".typed-text");

    function type() {
        const currentString = strings[stringIndex];
        if (isDeleting) {
            typedTextSpan.textContent = currentString.substring(0, charIndex - 1);
            charIndex--;
            setTimeout(type, erasingDelay);
        } else {
            typedTextSpan.textContent = currentString.substring(0, charIndex + 1);
            charIndex++;
            setTimeout(type, typingDelay);
        }

        if (!isDeleting && charIndex === currentString.length) {
            isDeleting = true;
            setTimeout(type, newStringDelay);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            stringIndex = (stringIndex + 1) % strings.length;
            setTimeout(type, 500);
        }
    }
    
    if (typedTextSpan) {
        setTimeout(type, 1000);
    }

    // 4. Scroll Active Link Observer
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    // 5. Certificate Mock Data and Modal Display
    const certData = {
        'python-ds': {
            title: 'Python for Data Science',
            issuer: 'IBM SkillsBuild',
            recipient: 'Lahari Reddy',
            date: '03 Apr 2026',
            hours: '20 Hours',
            credentialId: 'SN-COURSE-V1:COGNITIVECLASS+PY0101EN+V3',
            description: 'Demonstrated proficiency in Python programming fundamentals, including data structures, logic, functions, data manipulation using pandas and numpy libraries, and scraping web data.',
            signature: 'Leon Katsnelson',
            signerTitle: 'Director, Cognitive Class',
            skills: ['Python Coding', 'Data Structures', 'Numpy & Pandas', 'Data Analysis']
        },
        'data-viz': {
            title: 'Data Visualization with Python',
            issuer: 'IBM SkillsBuild',
            recipient: 'Lahari Reddy',
            date: '04 Apr 2026',
            hours: '3 Hours',
            credentialId: 'SN-COURSE-V1:COGNITIVECLASS+DV0101EN+V2',
            description: 'Acquired core competencies in creating meaningful visualizations using popular Python libraries such as Matplotlib, Seaborn, and Folium for geospatial data rendering.',
            signature: 'Leon Katsnelson',
            signerTitle: 'Director, Cognitive Class',
            skills: ['Matplotlib', 'Seaborn', 'Folium Map Rendering', 'Data Storytelling']
        },
        'ignite-india': {
            title: 'Ignite India 5.0 Program',
            issuer: 'Wadhwani Foundation',
            recipient: 'Lahari Reddy',
            date: '01 Jan 2026',
            hours: '42 Hours',
            credentialId: 'WF-IGNITE-5.0-REVA-2026',
            description: 'Successfully completed the Ignite India entrepreneurship curriculum, gaining hands-on training in business ideation, customer validation, product development modeling, and financial planning.',
            signature: 'Mehul Patel',
            signerTitle: 'President, Wadhwani Global Entrepreneur',
            skills: ['Business Ideation', 'Financial Planning', 'Business Modeling', 'Pitching']
        },
        'job-ready': {
            title: 'Employability Skills - JobReady',
            issuer: 'Wadhwani Foundation',
            recipient: 'Bitragunta Lahari Reddy',
            date: '15 Jun 2025',
            hours: '113 Hours',
            credentialId: 'WF-JOBREADY-BASIC-2025',
            description: 'Completed comprehensive skill training focusing on basic employability skills, collaboration, professional communication, presentation, digital literacy, and adaptive learning.',
            signature: 'Ajay Kela',
            signerTitle: 'CEO, Wadhwani Foundation',
            skills: ['Professional Communication', 'Digital Literacy', 'Collaboration', 'Problem Solving']
        },
        'hack-algo': {
            title: 'HACK.ALGO Hackathon Participation',
            issuer: 'GDG On Campus REVA University',
            recipient: 'B Lahari Reddy',
            date: '11 Apr 2026',
            hours: '24 Hours',
            credentialId: 'REVA-GDG-ALGO-2026-04',
            description: 'Actively participated in HACK.ALGO, a 24-hour collaborative hackathon co-organized with the Algorand Blockchain Club. Worked in a team to build algorithmic prototypes and present to tech leads.',
            signature: 'GDG Coordinator',
            signerTitle: 'GDG Reva University / ABC Leader',
            skills: ['Hackathon Collaboration', 'Algorithmic Solutions', 'Presentation', 'Rapid Prototyping']
        }
    };

    const certCards = document.querySelectorAll('[data-cert]');
    const modal = document.getElementById('cert-modal');
    const modalClose = document.getElementById('modal-close');
    
    // Elements inside modal to populate
    const mIssuer = document.getElementById('m-issuer');
    const mTitle = document.getElementById('m-title');
    const mRecipient = document.getElementById('m-recipient');
    const mPurpose = document.getElementById('m-purpose');
    const mCourse = document.getElementById('m-course');
    const mSignature = document.getElementById('m-signature');
    const mSignerTitle = document.getElementById('m-signer-title');
    
    const dIssuer = document.getElementById('d-issuer');
    const dRecipient = document.getElementById('d-recipient');
    const dHours = document.getElementById('d-hours');
    const dDate = document.getElementById('d-date');
    const dCredId = document.getElementById('d-cred-id');
    const dSkills = document.getElementById('d-skills');

    certCards.forEach(card => {
        card.addEventListener('click', () => {
            const certId = card.getAttribute('data-cert');
            const data = certData[certId];
            if (data) {
                // Populate certificate template
                mIssuer.textContent = data.issuer;
                mRecipient.textContent = data.recipient;
                mCourse.textContent = data.title;
                mSignature.textContent = data.signature;
                mSignerTitle.textContent = data.signerTitle;
                
                // Sidebar details
                dIssuer.textContent = data.issuer;
                dRecipient.textContent = data.recipient;
                dHours.textContent = data.hours;
                dDate.textContent = data.date;
                dCredId.textContent = data.credentialId;
                
                // Skills list inside modal
                dSkills.innerHTML = '';
                data.skills.forEach(skill => {
                    const tag = document.createElement('span');
                    tag.className = 'skill-tag';
                    tag.style.fontSize = '0.8rem';
                    tag.style.padding = '0.4rem 0.8rem';
                    tag.textContent = skill;
                    dSkills.appendChild(tag);
                });

                // Show modal
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Disable background scroll
            }
        });
    });

    // Close Modal
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Re-enable background scroll
    }

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // 6. Contact Form Validation and Mock Submit
    const contactForm = document.getElementById('contact-form');
    const submitPopup = document.getElementById('submit-popup');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic values check
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const message = document.getElementById('form-message').value.trim();
            
            if (!name || !email || !message) {
                alert('Please fill out all fields.');
                return;
            }
            
            // Show Success Notification Popup
            submitPopup.classList.add('active');
            
            // Clear Form
            contactForm.reset();
            
            // Auto hide notification after 4 seconds
            setTimeout(() => {
                submitPopup.classList.remove('active');
            }, 4000);
        });
    }
});
