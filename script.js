document.addEventListener('DOMContentLoaded', () => {
    
    // ==================== 1. MOBILE MENU TOGGLE ====================
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            
            // Palitan ang icon (Menu to Close X)
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileMenu.classList.contains('active')) {
                icon.className = 'bx bx-x';
            } else {
                icon.className = 'bx bx-menu';
            }
        });

        // Isara ang menu kapag pinindot ang isang link
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                mobileMenuBtn.querySelector('i').className = 'bx bx-menu';
            });
        });
    }

    // ==================== 2. FEEDBACK FORM (AJAX) ====================
    const form = document.getElementById('feedbackForm');
    const formStatus = document.getElementById('formStatus');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Pigilan ang page reload

            const submitBtn = form.querySelector('.btn-submit');
            const originalBtnText = submitBtn.innerHTML;

            // Palitan ang text ng button habang nagse-send
            submitBtn.innerHTML = 'Sending... <i class="bx bx-loader-alt bx-spin"></i>';
            submitBtn.disabled = true;
            formStatus.className = 'form-message';
            formStatus.style.display = 'none';

            // Kunin ang FormSubmit action URL
            const formAction = form.getAttribute('action');
            const formData = new FormData(form);

            // I-send gamit ang Fetch API (para hindi lumipat ng page)
            fetch(formAction, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => {
                if (response.ok) {
                    // Success!
                    formStatus.className = 'form-message success';
                    formStatus.textContent = 'Thank you! Your message has been sent directly to my email.';
                    form.reset(); // Linisin ang form
                } else {
                    throw new Error('Network response was not ok');
                }
            })
            .catch(error => {
                // Error (e.g. walang internet)
                formStatus.className = 'form-message error';
                formStatus.textContent = 'Oops! Something went wrong. Please try again later.';
            })
            .finally(() => {
                // Ibalik ang button sa normal
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                
                // Itago ang message after 6 seconds
                setTimeout(() => {
                    if(formStatus) formStatus.style.display = 'none';
                }, 6000);
            });
        });
    }
});