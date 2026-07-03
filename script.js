document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));

    // Demo Interaction Logic
    const pinThirdWave = document.getElementById('pin-third-wave');
    const mockupMapView = document.getElementById('mockup-map-view');
    const mockupPitchView = document.getElementById('mockup-pitch-view');
    
    const generatingState = document.getElementById('generating-state');
    const generatedPitch = document.getElementById('generated-pitch');
    const pitchActions = document.getElementById('pitch-actions');
    const aiHeaderText = document.getElementById('ai-header-text');
    
    const mockupItems = document.querySelectorAll('.mockup-item');

    if (pinThirdWave) {
        pinThirdWave.addEventListener('click', () => {
            // Switch views
            mockupMapView.classList.remove('active-view');
            mockupPitchView.classList.add('active-view');
            
            // Update sidebar active state
            mockupItems.forEach(item => item.classList.remove('active'));
            if(mockupItems.length > 1) mockupItems[1].classList.add('active');

            // Reset generation state
            generatingState.classList.remove('hidden');
            generatedPitch.classList.add('hidden');
            pitchActions.classList.add('hidden');
            if (aiHeaderText) aiHeaderText.innerHTML = '<i data-lucide="zap" class="ai-icon"></i> Groq AI Synthesizing...';
            lucide.createIcons();

            // Simulate AI generating delay
            setTimeout(() => {
                generatingState.classList.add('hidden');
                generatedPitch.classList.remove('hidden');
                pitchActions.classList.remove('hidden');
                
                if (aiHeaderText) aiHeaderText.innerHTML = '<i data-lucide="zap" class="ai-icon"></i> Groq AI Synthesized Pitch';
                lucide.createIcons();
            }, 2500);
        });
        
        // Add click handler to sidebar map item to reset demo
        if(mockupItems.length > 0) {
            mockupItems[0].addEventListener('click', () => {
                mockupPitchView.classList.remove('active-view');
                mockupMapView.classList.add('active-view');
                mockupItems.forEach(item => item.classList.remove('active'));
                mockupItems[0].classList.add('active');
            });
        }
    }
});
