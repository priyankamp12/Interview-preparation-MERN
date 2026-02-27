// HTML Interview Questions Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for navigation
    const navLinks = document.querySelectorAll('.question-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Highlight active navigation
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.question-nav a');

    function updateActiveNav() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);

    // Copy code functionality
    const codeBlocks = document.querySelectorAll('pre');
    codeBlocks.forEach(block => {
        // Create copy button
        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-btn';
        copyBtn.textContent = '📋 Copy';
        copyBtn.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            background: #3498db;
            color: white;
            border: none;
            padding: 5px 10px;
            border-radius: 4px;
            cursor: pointer;
            font-size: 12px;
            z-index: 10;
        `;
        
        // Make pre element relative
        block.style.position = 'relative';
        block.appendChild(copyBtn);

        copyBtn.addEventListener('click', function() {
            const text = block.textContent;
            navigator.clipboard.writeText(text).then(() => {
                copyBtn.textContent = '✅ Copied!';
                setTimeout(() => {
                    copyBtn.textContent = '📋 Copy';
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy:', err);
                copyBtn.textContent = '❌ Failed';
                setTimeout(() => {
                    copyBtn.textContent = '📋 Copy';
                }, 2000);
            });
        });
    });

    // Expandable answers
    const questions = document.querySelectorAll('.question');
    questions.forEach((question, index) => {
        const answer = question.querySelector('.answer');
        const h3 = question.querySelector('h3');
        
        // Initially collapse answers except first one
        if (index > 0) {
            answer.style.display = 'none';
            h3.innerHTML += ' <span style="color: #3498db;">▼</span>';
        } else {
            h3.innerHTML += ' <span style="color: #3498db;">▲</span>';
        }

        h3.style.cursor = 'pointer';
        h3.addEventListener('click', function() {
            const isHidden = answer.style.display === 'none';
            answer.style.display = isHidden ? 'block' : 'none';
            
            const arrow = this.querySelector('span');
            arrow.textContent = isHidden ? '▲' : '▼';
            
            // Smooth animation
            if (isHidden) {
                answer.style.animation = 'slideDown 0.3s ease-out';
            }
        });
    });

    // Search functionality
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = '🔍 Search questions...';
    searchInput.style.cssText = `
        width: 100%;
        padding: 1rem;
        margin-bottom: 2rem;
        border: 2px solid #ddd;
        border-radius: 8px;
        font-size: 1rem;
        background: white;
    `;

    const main = document.querySelector('main');
    main.insertBefore(searchInput, main.firstChild);

    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const questions = document.querySelectorAll('.question');
        
        questions.forEach(question => {
            const text = question.textContent.toLowerCase();
            const answer = question.querySelector('.answer');
            
            if (text.includes(searchTerm)) {
                question.style.display = 'block';
                if (searchTerm.length > 0) {
                    answer.style.display = 'block';
                    const h3 = question.querySelector('h3');
                    const arrow = h3.querySelector('span');
                    if (arrow) arrow.textContent = '▲';
                }
            } else {
                question.style.display = 'none';
            }
        });

        // Show section headers if they have visible questions
        sections.forEach(section => {
            const visibleQuestions = section.querySelectorAll('.question[style="display: block;"]');
            section.style.display = visibleQuestions.length > 0 ? 'block' : 'none';
        });
    });

    // Progress indicator
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: linear-gradient(90deg, #3498db, #2ecc71);
        z-index: 1000;
        transition: width 0.3s ease;
    `;
    document.body.appendChild(progressBar);

    function updateProgressBar() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    }

    window.addEventListener('scroll', updateProgressBar);

    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + F to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
            e.preventDefault();
            searchInput.focus();
        }
        
        // Escape to clear search
        if (e.key === 'Escape') {
            searchInput.value = '';
            searchInput.dispatchEvent(new Event('input'));
        }
    });

    // Print-friendly styles
    const printBtn = document.createElement('button');
    printBtn.textContent = '🖨️ Print Questions';
    printBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #2ecc71;
        color: white;
        border: none;
        padding: 10px 15px;
        border-radius: 25px;
        cursor: pointer;
        font-weight: 500;
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    `;
    
    printBtn.addEventListener('click', function() {
        window.print();
    });
    
    document.body.appendChild(printBtn);

    // Theme toggle (dark/light mode)
    const themeToggle = document.createElement('button');
    themeToggle.textContent = '🌙 Dark Mode';
    themeToggle.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: #34495e;
        color: white;
        border: none;
        padding: 10px 15px;
        border-radius: 25px;
        cursor: pointer;
        font-weight: 500;
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    `;
    
    let isDarkMode = false;
    themeToggle.addEventListener('click', function() {
        isDarkMode = !isDarkMode;
        
        if (isDarkMode) {
            document.body.style.background = 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)';
            this.textContent = '☀️ Light Mode';
            this.style.background = '#ecf0f1';
            this.style.color = '#2c3e50';
        } else {
            document.body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            this.textContent = '🌙 Dark Mode';
            this.style.background = '#34495e';
            this.style.color = 'white';
        }
    });
    
    document.body.appendChild(themeToggle);
});

// Add slide down animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            max-height: 0;
        }
        to {
            opacity: 1;
            max-height: 1000px;
        }
    }
    
    .copy-btn:hover {
        background: #2980b9 !important;
        transform: scale(1.05);
    }
    
    @media print {
        .question-nav,
        .copy-btn,
        #searchInput,
        .progress-bar,
        .print-btn,
        .theme-toggle {
            display: none !important;
        }
        
        .question {
            page-break-inside: avoid;
            border: 1px solid #ddd;
        }
        
        pre {
            page-break-inside: avoid;
        }
    }
`;
document.head.appendChild(style);
