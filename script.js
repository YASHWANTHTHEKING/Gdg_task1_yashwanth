document.addEventListener('DOMContentLoaded', () => {
    
    const toggleButton = document.getElementById('toggle-schedule');
    const scheduleDetails = document.getElementById('schedule-details');
    
    toggleButton.addEventListener('click', () => {
        scheduleDetails.classList.toggle('hidden');
        
        if (scheduleDetails.classList.contains('hidden')) {
            toggleButton.textContent = 'View Full Schedule';
        } else {
            toggleButton.textContent = 'Hide Schedule';
        }
    });

    const registrationForm = document.getElementById('registration-form');
    const thankYouMessage = document.getElementById('thank-you-message');

    registrationForm.addEventListener('submit', (event) => {
        event.preventDefault(); 

        const submitButton = registrationForm.querySelector('.submit-btn');

        submitButton.textContent = 'Processing...';
        submitButton.disabled = true;

        setTimeout(() => {
            registrationForm.querySelectorAll('label, input, button[type="submit"]').forEach(el => {
                el.style.display = 'none';
            });
            
            thankYouMessage.classList.remove('hidden');
        }, 800);
    });

});