// Interactive features for React.js Interview Questions

document.addEventListener('DOMContentLoaded', function() {
    // Add syntax highlighting to code blocks
    const codeBlocks = document.querySelectorAll('pre code');
    codeBlocks.forEach(block => {
        // Simple syntax highlighting
        let code = block.innerHTML;
        
        // Highlight keywords
        const keywords = ['function', 'const', 'let', 'var', 'if', 'else', 'return', 'class', 'extends', 'import', 'export', 'default', 'new', 'this', 'typeof', 'instanceof', 'try', 'catch', 'finally', 'throw', 'async', 'await'];
        keywords.forEach(keyword => {
            const regex = new RegExp(`\\b${keyword}\\b`, 'g');
            code = code.replace(regex, '<span class="keyword">$&</span>');
        });
        
        // Highlight strings
        code = code.replace(/(["'`])(?:(?=(\\?))\2.)*?\1/g, '<span class="string">$&</span>');
        
        // Highlight numbers
        code = code.replace(/\b(\d+)\b/g, '<span class="number">$1</span>');
        
        // Highlight comments
        code = code.replace(/(\/\/.*$)/gm, '<span class="comment">$1</span>');
        code = code.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="comment">$1</span>');
        
        // Highlight function names
        code = code.replace(/\b(function\s+)([a-zA-Z_$][a-zA-Z0-9_$]*)/g, '$1<span class="function">$2</span>');
        
        block.innerHTML = code;
    });
    
    // Add copy-to-clipboard functionality
    codeBlocks.forEach(block => {
        const button = document.createElement('button');
        button.className = 'copy-button';
        button.textContent = '📋 Copy';
        button.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            background: #667eea;
            color: white;
            border: none;
            padding: 5px 10px;
            border-radius: 4px;
            cursor: pointer;
            font-size: 12px;
            z-index: 10;
            transition: background 0.3s ease;
        `;
        
        const pre = block.parentElement;
        pre.style.position = 'relative';
        pre.appendChild(button);
        
        button.addEventListener('click', function() {
            navigator.clipboard.writeText(block.textContent).then(() => {
                button.textContent = '✅ Copied!';
                button.style.background = '#48bb78';
                setTimeout(() => {
                    button.textContent = '📋 Copy';
                    button.style.background = '#667eea';
                }, 2000);
            }).catch(() => {
                button.textContent = '❌ Failed';
                button.style.background = '#f56565';
                setTimeout(() => {
                    button.textContent = '📋 Copy';
                    button.style.background = '#667eea';
                }, 2000);
            });
        });
        
        button.addEventListener('mouseenter', function() {
            button.style.background = '#5a67d8';
        });
        
        button.addEventListener('mouseleave', function() {
            if (button.textContent === '📋 Copy') {
                button.style.background = '#667eea';
            }
        });
    });
    
    // Add expand/collapse functionality for answers
    const questions = document.querySelectorAll('.question');
    questions.forEach(question => {
        const answer = question.querySelector('.answer');
        const title = question.querySelector('h3');
        
        if (answer && title) {
            // Create toggle button
            const toggleButton = document.createElement('button');
            toggleButton.className = 'toggle-button';
            toggleButton.textContent = '▼ Show Answer';
            toggleButton.style.cssText = `
                background: #667eea;
                color: white;
                border: none;
                padding: 8px 16px;
                border-radius: 6px;
                cursor: pointer;
                font-size: 14px;
                margin-top: 10px;
                transition: all 0.3s ease;
                display: inline-block;
            `;
            
            title.appendChild(toggleButton);
            
            // Initially hide answers
            answer.style.display = 'none';
            answer.style.overflow = 'hidden';
            answer.style.transition = 'all 0.3s ease';
            
            let isExpanded = false;
            
            toggleButton.addEventListener('click', function() {
                isExpanded = !isExpanded;
                
                if (isExpanded) {
                    answer.style.display = 'block';
                    toggleButton.textContent = '▲ Hide Answer';
                    toggleButton.style.background = '#48bb78';
                } else {
                    answer.style.display = 'none';
                    toggleButton.textContent = '▼ Show Answer';
                    toggleButton.style.background = '#667eea';
                }
            });
            
            toggleButton.addEventListener('mouseenter', function() {
                if (!isExpanded) {
                    toggleButton.style.background = '#5a67d8';
                } else {
                    toggleButton.style.background = '#38a169';
                }
            });
            
            toggleButton.addEventListener('mouseleave', function() {
                if (!isExpanded) {
                    toggleButton.style.background = '#667eea';
                } else {
                    toggleButton.style.background = '#48bb78';
                }
            });
        }
    });
    
    // Add smooth scroll indicator
    const navLinks = document.querySelectorAll('.question-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offset = 100; // Account for sticky nav
                const targetPosition = targetSection.offsetTop - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update active state
                navLinks.forEach(l => l.style.background = 'transparent');
                this.style.background = '#667eea';
                this.style.color = 'white';
            }
        });
    });
    
    // Add scroll progress indicator
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #667eea, #764ba2);
        z-index: 1000;
        transition: width 0.3s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollProgress = (scrollTop / scrollHeight) * 100;
        progressBar.style.width = scrollProgress + '%';
    });
    
    // Add search functionality
    const searchContainer = document.createElement('div');
    searchContainer.style.cssText = `
        position: sticky;
        top: 60px;
        background: white;
        padding: 1rem 2rem;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        z-index: 99;
        max-width: 1200px;
        margin: 0 auto;
    `;
    
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = '🔍 Search questions...';
    searchInput.style.cssText = `
        width: 100%;
        padding: 12px 16px;
        border: 2px solid #e2e8f0;
        border-radius: 8px;
        font-size: 16px;
        transition: border-color 0.3s ease;
    `;
    
    searchContainer.appendChild(searchInput);
    
    const main = document.querySelector('main');
    main.insertBefore(searchContainer, main.firstChild);
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const questions = document.querySelectorAll('.question');
        
        questions.forEach(question => {
            const text = question.textContent.toLowerCase();
            if (text.includes(searchTerm) || searchTerm === '') {
                question.style.display = 'block';
                question.style.animation = 'fadeIn 0.3s ease';
            } else {
                question.style.display = 'none';
            }
        });
        
        // Show message if no results
        const visibleQuestions = document.querySelectorAll('.question[style="display: block"]');
        let noResults = document.querySelector('.no-results');
        
        if (visibleQuestions.length === 0 && searchTerm !== '') {
            if (!noResults) {
                noResults = document.createElement('div');
                noResults.className = 'no-results';
                noResults.textContent = 'No questions found matching your search.';
                noResults.style.cssText = `
                    text-align: center;
                    padding: 2rem;
                    color: #718096;
                    font-size: 18px;
                `;
                main.appendChild(noResults);
            }
        } else if (noResults) {
            noResults.remove();
        }
    });
    
    // Add CSS animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        .copy-button:hover {
            transform: scale(1.05);
        }
        
        .toggle-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        }
        
        .question {
            animation: fadeIn 0.5s ease;
        }
    `;
    document.head.appendChild(style);
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        // Press '/' to focus search
        if (e.key === '/' && document.activeElement !== searchInput) {
            e.preventDefault();
            searchInput.focus();
        }
        
        // Press 'Escape' to clear search
        if (e.key === 'Escape' && document.activeElement === searchInput) {
            searchInput.value = '';
            searchInput.dispatchEvent(new Event('input'));
            searchInput.blur();
        }
    });
    
    // Add print button
    const printButton = document.createElement('button');
    printButton.textContent = '🖨️ Print';
    printButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #667eea;
        color: white;
        border: none;
        padding: 12px 20px;
        border-radius: 25px;
        cursor: pointer;
        font-size: 14px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    printButton.addEventListener('click', function() {
        window.print();
    });
    
    printButton.addEventListener('mouseenter', function() {
        this.style.background = '#5a67d8';
        this.style.transform = 'translateY(-2px)';
    });
    
    printButton.addEventListener('mouseleave', function() {
        this.style.background = '#667eea';
        this.style.transform = 'translateY(0)';
    });
    
    document.body.appendChild(printButton);
    
    console.log('🚀 React.js Interview Questions loaded successfully!');
    console.log('Features: Search, copy code, expand/collapse answers, print support');
});
