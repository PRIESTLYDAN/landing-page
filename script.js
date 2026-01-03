// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form submission handler
document.getElementById('signup-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const form = this;
    const button = form.querySelector('button');
    const originalText = button.textContent;
    
    // Simple validation
    if (!email || !email.includes('@')) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Simulate form submission (replace with actual API call)
    button.textContent = 'Submitting...';
    button.disabled = true;
    
    // In a real implementation, you would send this to your backend/API
    console.log('Email submitted:', email);
    
    // Simulate API delay
    setTimeout(() => {
        button.textContent = '✓ Success! Check your email';
        button.style.backgroundColor = '#10b981';
        form.reset();
        
        // Reset after 3 seconds
        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
            button.style.backgroundColor = '';
        }, 3000);
    }, 1000);
});

