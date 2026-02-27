// JavaScript Interview Questions Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive features
    initializeNavigation();
    initializeSearch();
    initializeCodeFeatures();
    initializeTheme();
    initializeProgress();
    initializeKeyboardShortcuts();
    initializePerformanceMonitoring();
    initializeExpandableAnswers();
    initializeTooltips();
});

// Navigation functionality
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.question-nav a');
    const sections = document.querySelectorAll('section');
    
    // Smooth scroll for navigation links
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
    
    // Highlight active navigation on scroll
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
    
    const navItems = document.querySelectorAll('.question-nav a');
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();
}

// Search functionality
function initializeSearch() {
    // Create search container
    const searchContainer = document.createElement('div');
    searchContainer.className = 'search-container';
    
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.className = 'search-input';
    searchInput.placeholder = '🔍 Search JavaScript questions...';
    
    searchContainer.appendChild(searchInput);
    
    const main = document.querySelector('main');
    main.insertBefore(searchContainer, main.firstChild);
    
    // Search functionality
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const questions = document.querySelectorAll('.question');
        const sections = document.querySelectorAll('section');
        
        questions.forEach(question => {
            const text = question.textContent.toLowerCase();
            const answer = question.querySelector('.answer');
            
            if (text.includes(searchTerm)) {
                question.style.display = 'block';
                
                // Expand answers if searching
                if (searchTerm.length > 0 && answer) {
                    answer.classList.remove('collapsed');
                }
                
                // Highlight matching text
                if (searchTerm.length > 2) {
                    highlightText(question, searchTerm);
                } else {
                    removeHighlight(question);
                }
            } else {
                question.style.display = 'none';
            }
        });
        
        // Show/hide sections based on visible questions
        sections.forEach(section => {
            const visibleQuestions = section.querySelectorAll('.question[style="display: block;"]');
            section.style.display = visibleQuestions.length > 0 ? 'block' : 'none';
        });
        
        // Show search results count
        updateSearchResults(questions, searchTerm);
    });
    
    // Clear search on Escape
    searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            this.value = '';
            this.dispatchEvent(new Event('input'));
            this.blur();
        }
    });
}

// Highlight search results
function highlightText(element, searchTerm) {
    removeHighlight(element);
    
    const walker = document.createTreeWalker(
        element,
        NodeFilter.SHOW_TEXT,
        null,
        false
    );
    
    const textNodes = [];
    let node;
    
    while (node = walker.nextNode()) {
        if (node.nodeValue.toLowerCase().includes(searchTerm)) {
            textNodes.push(node);
        }
    }
    
    textNodes.forEach(textNode => {
        const parent = textNode.parentNode;
        const text = textNode.nodeValue;
        const regex = new RegExp(`(${searchTerm})`, 'gi');
        
        const span = document.createElement('span');
        span.innerHTML = text.replace(regex, '<mark>$1</mark>');
        
        parent.replaceChild(span, textNode);
    });
}

function removeHighlight(element) {
    const highlights = element.querySelectorAll('mark');
    highlights.forEach(mark => {
        const parent = mark.parentNode;
        parent.replaceChild(document.createTextNode(mark.textContent), mark);
        parent.normalize();
    });
}

function updateSearchResults(questions, searchTerm) {
    const visibleCount = Array.from(questions).filter(q => 
        q.style.display !== 'none'
    ).length;
    
    // Update search results display
    let resultsDisplay = document.getElementById('search-results');
    if (!resultsDisplay) {
        resultsDisplay = document.createElement('div');
        resultsDisplay.id = 'search-results';
        resultsDisplay.style.cssText = `
            text-align: center;
            margin-bottom: 1rem;
            font-weight: bold;
            color: #7f8c8d;
        `;
        document.querySelector('.search-container').appendChild(resultsDisplay);
    }
    
    if (searchTerm) {
        resultsDisplay.textContent = `Found ${visibleCount} result${visibleCount !== 1 ? 's' : ''}`;
    } else {
        resultsDisplay.textContent = '';
    }
}

// Code features
function initializeCodeFeatures() {
    const codeBlocks = document.querySelectorAll('pre');
    
    codeBlocks.forEach((block, index) => {
        // Add copy button
        addCopyButton(block);
        
        // Add line numbers
        addLineNumbers(block);
        
        // Add syntax highlighting
        applySyntaxHighlighting(block);
        
        // Add run button for executable code
        if (isExecutableCode(block.textContent)) {
            addRunButton(block, index);
        }
    });
}

function addCopyButton(block) {
    const copyBtn = document.createElement('button');
    copyBtn.className = 'copy-btn';
    copyBtn.textContent = '📋 Copy';
    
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
    
    block.appendChild(copyBtn);
}

function addLineNumbers(block) {
    const lines = block.textContent.split('\n');
    const lineNumbers = lines.map((_, i) => i + 1).join('\n');
    
    const lineNumbersContainer = document.createElement('div');
    lineNumbersContainer.className = 'line-numbers';
    lineNumbersContainer.textContent = lineNumbers;
    lineNumbersContainer.style.cssText = `
        position: absolute;
        left: 0;
        top: 0;
        padding: 1.5rem 0.5rem;
        background: #1a202c;
        color: #718096;
        user-select: none;
        font-family: 'Courier New', monospace;
        font-size: 0.85rem;
        line-height: 1.5;
    `;
    
    block.style.position = 'relative';
    block.style.paddingLeft = '3rem';
    block.insertBefore(lineNumbersContainer, block.firstChild);
}

function applySyntaxHighlighting(block) {
    const code = block.textContent;
    
    // Simple syntax highlighting
    let highlighted = code
        .replace(/\b(function|const|let|var|if|else|for|while|return|class|extends|new|this|async|await|try|catch|throw|import|export|from|default)\b/g, '<span class="keyword">$1</span>')
        .replace(/\b(true|false|null|undefined)\b/g, '<span class="keyword">$1</span>')
        .replace(/'([^']*)'/g, '<span class="string">\'$1\'</span>')
        .replace(/"([^"]*)"/g, '<span class="string">"$1"</span>')
        .replace(/`([^`]*)`/g, '<span class="string">`$1`</span>')
        .replace(/\b(\d+)\b/g, '<span class="number">$1</span>')
        .replace(/\/\/(.*)$/gm, '<span class="comment">//$1</span>')
        .replace(/\/\*([\s\S]*?)\*\//g, '<span class="comment">/*$1*/</span>');
    
    // Apply highlighting if it's a code block without HTML
    if (!block.innerHTML.includes('<')) {
        block.innerHTML = highlighted;
    }
}

function isExecutableCode(code) {
    // Simple heuristic to detect executable code snippets
    const executablePatterns = [
        /console\.log/,
        /function\s+\w+\s*\(/,
        /const\s+\w+\s*=/,
        /let\s+\w+\s*=/,
        /var\s+\w+\s*=/,
        /class\s+\w+/,
        /new\s+\w+/,
        /return\s+/
    ];
    
    return executablePatterns.some(pattern => pattern.test(code));
}

function addRunButton(block, index) {
    const runBtn = document.createElement('button');
    runBtn.className = 'run-btn';
    runBtn.textContent = '▶ Run';
    runBtn.style.cssText = `
        position: absolute;
        top: 10px;
        right: 70px;
        background: #27ae60;
        color: white;
        border: none;
        padding: 5px 10px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 12px;
        z-index: 10;
        transition: all 0.3s ease;
    `;
    
    runBtn.addEventListener('click', function() {
        executeCode(block.textContent, index);
    });
    
    runBtn.addEventListener('mouseenter', function() {
        this.style.background = '#229954';
    });
    
    runBtn.addEventListener('mouseleave', function() {
        this.style.background = '#27ae60';
    });
    
    block.appendChild(runBtn);
}

function executeCode(code, index) {
    try {
        // Create console output capture
        const originalLog = console.log;
        const outputs = [];
        
        console.log = function(...args) {
            outputs.push(args.map(arg => 
                typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
            ).join(' '));
            originalLog.apply(console, args);
        };
        
        // Execute the code
        const result = eval(code);
        
        // Restore console.log
        console.log = originalLog;
        
        // Show output
        showCodeOutput(index, outputs, result);
        
    } catch (error) {
        console.log = console.log; // Restore in case of error
        showCodeError(index, error.message);
    }
}

function showCodeOutput(index, outputs, result) {
    let outputHtml = '<div class="code-output"><h4>Output:</h4><pre>';
    
    if (outputs.length > 0) {
        outputHtml += outputs.join('\n');
    }
    
    if (result !== undefined) {
        outputHtml += '\nResult: ' + (typeof result === 'object' ? JSON.stringify(result, null, 2) : result);
    }
    
    outputHtml += '</pre></div>';
    
    displayCodeResult(index, outputHtml, 'success');
}

function showCodeError(index, errorMessage) {
    const outputHtml = `<div class="code-output error"><h4>Error:</h4><pre>${errorMessage}</pre></div>`;
    displayCodeResult(index, outputHtml, 'error');
}

function displayCodeResult(index, html, type) {
    // Remove existing output
    const existingOutput = document.getElementById(`code-output-${index}`);
    if (existingOutput) {
        existingOutput.remove();
    }
    
    // Create output container
    const outputContainer = document.createElement('div');
    outputContainer.id = `code-output-${index}`;
    outputContainer.innerHTML = html;
    outputContainer.style.cssText = `
        margin-top: 1rem;
        padding: 1rem;
        background: ${type === 'error' ? '#fee' : '#efe'};
        border-radius: 4px;
        border-left: 4px solid ${type === 'error' ? '#e74c3c' : '#27ae60'};
    `;
    
    // Find the code block and add output after it
    const codeBlocks = document.querySelectorAll('pre');
    if (codeBlocks[index]) {
        codeBlocks[index].parentNode.insertBefore(outputContainer, codeBlocks[index].nextSibling);
        
        // Scroll to output
        outputContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Theme functionality
function initializeTheme() {
    const themeToggle = document.createElement('button');
    themeToggle.className = 'theme-toggle';
    themeToggle.textContent = '🌙 Dark Mode';
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        this.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
        
        // Save preference
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
    
    document.body.appendChild(themeToggle);
    
    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️ Light Mode';
    }
}

// Progress indicator
function initializeProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    document.body.appendChild(progressBar);
    
    function updateProgressBar() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    }
    
    window.addEventListener('scroll', updateProgressBar);
    updateProgressBar();
}

// Keyboard shortcuts
function initializeKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + F for search
        if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
            e.preventDefault();
            document.querySelector('.search-input').focus();
        }
        
        // Ctrl/Cmd + K for search (alternative)
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            document.querySelector('.search-input').focus();
        }
        
        // Escape to clear search
        if (e.key === 'Escape') {
            const searchInput = document.querySelector('.search-input');
            if (document.activeElement === searchInput) {
                searchInput.value = '';
                searchInput.dispatchEvent(new Event('input'));
                searchInput.blur();
            }
        }
        
        // Ctrl/Cmd + D for dark mode toggle
        if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
            e.preventDefault();
            document.querySelector('.theme-toggle').click();
        }
        
        // Number keys for navigation
        if (e.key >= '1' && e.key <= '6' && !e.ctrlKey && !e.metaKey && !e.altKey) {
            const navLinks = document.querySelectorAll('.question-nav a');
            const index = parseInt(e.key) - 1;
            if (navLinks[index]) {
                navLinks[index].click();
            }
        }
    });
}

// Performance monitoring
function initializePerformanceMonitoring() {
    if (!performance.memory) return;
    
    const metrics = document.createElement('div');
    metrics.className = 'metrics hidden';
    metrics.innerHTML = `
        <div>Memory: <span id="memory-usage">0 MB</span></div>
        <div>Performance: <span id="performance-score">0</span></div>
    `;
    
    document.body.appendChild(metrics);
    
    // Toggle metrics with 'p' key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'p' && !e.ctrlKey && !e.metaKey && !e.altKey) {
            metrics.classList.toggle('hidden');
        }
    });
    
    // Update metrics periodically
    setInterval(() => {
        if (!metrics.classList.contains('hidden')) {
            updateMetrics();
        }
    }, 1000);
}

function updateMetrics() {
    if (performance.memory) {
        const usedMB = (performance.memory.usedJSHeapSize / 1024 / 1024).toFixed(2);
        document.getElementById('memory-usage').textContent = `${usedMB} MB`;
    }
    
    // Simple performance score based on memory usage
    if (performance.memory) {
        const usagePercent = (performance.memory.usedJSHeapSize / performance.memory.jsHeapSizeLimit) * 100;
        let score = 100;
        
        if (usagePercent > 80) score = 20;
        else if (usagePercent > 60) score = 40;
        else if (usagePercent > 40) score = 60;
        else if (usagePercent > 20) score = 80;
        
        document.getElementById('performance-score').textContent = score;
    }
}

// Expandable answers
function initializeExpandableAnswers() {
    const questions = document.querySelectorAll('.question');
    
    questions.forEach((question, index) => {
        const answer = question.querySelector('.answer');
        const h3 = question.querySelector('h3');
        
        if (!answer || !h3) return;
        
        // Add expand/collapse functionality
        h3.style.cursor = 'pointer';
        h3.style.position = 'relative';
        
        // Add expand/collapse indicator
        const indicator = document.createElement('span');
        indicator.textContent = '▼';
        indicator.style.cssText = `
            position: absolute;
            right: 0;
            top: 50%;
            transform: translateY(-50%);
            color: #3498db;
            transition: transform 0.3s ease;
        `;
        h3.appendChild(indicator);
        
        // Initially collapse answers except first few
        if (index > 2) {
            answer.classList.add('collapsed');
            indicator.style.transform = 'translateY(-50%) rotate(-90deg)';
        }
        
        h3.addEventListener('click', function() {
            answer.classList.toggle('collapsed');
            const isCollapsed = answer.classList.contains('collapsed');
            indicator.style.transform = isCollapsed ? 'translateY(-50%) rotate(-90deg)' : 'translateY(-50%)';
        });
    });
}

// Tooltips
function initializeTooltips() {
    // Add tooltips to code elements
    const codeElements = document.querySelectorAll('code');
    
    codeElements.forEach(code => {
        if (code.textContent.length > 10) {
            code.classList.add('tooltip');
            
            const tooltip = document.createElement('span');
            tooltip.className = 'tooltiptext';
            tooltip.textContent = 'Click to copy';
            
            code.appendChild(tooltip);
            
            code.addEventListener('click', function() {
                navigator.clipboard.writeText(this.textContent).then(() => {
                    tooltip.textContent = 'Copied!';
                    setTimeout(() => {
                        tooltip.textContent = 'Click to copy';
                    }, 1000);
                });
            });
        }
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Add print functionality
function addPrintButton() {
    const printBtn = document.createElement('button');
    printBtn.textContent = '🖨️ Print';
    printBtn.className = 'print-btn';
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
        transition: all 0.3s ease;
    `;
    
    printBtn.addEventListener('click', () => window.print());
    printBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    printBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
    
    document.body.appendChild(printBtn);
}

// Initialize print button
addPrintButton();

// Add smooth reveal animation for sections
function initializeScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Initialize scroll animations
initializeScrollAnimations();
