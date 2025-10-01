document.addEventListener('DOMContentLoaded', function() {
            const form = document.getElementById('contactForm');
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            const nameError = document.getElementById('nameError');
            const emailError = document.getElementById('emailError');
            const messageError = document.getElementById('messageError');
            const successMessage = document.getElementById('successMessage');
            const charCount = document.getElementById('charCount');
            
            // Email validation regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            // Character count for message
            messageInput.addEventListener('input', function() {
                const count = messageInput.value.length;
                charCount.textContent = count;
                
                if (count > 500) {
                    charCount.style.color = 'var(--error)';
                } else if (count > 400) {
                    charCount.style.color = 'orange';
                } else {
                    charCount.style.color = 'var(--gray)';
                }
            });
            
            // Validation functions
            function validateName() {
                const name = nameInput.value.trim();
                if (name === '') {
                    showError(nameInput, nameError, 'Please enter your name');
                    return false;
                } else if (name.length < 2) {
                    showError(nameInput, nameError, 'Name must be at least 2 characters');
                    return false;
                } else {
                    showSuccess(nameInput);
                    hideError(nameError);
                    return true;
                }
            }
            
            function validateEmail() {
                const email = emailInput.value.trim();
                if (email === '') {
                    showError(emailInput, emailError, 'Please enter your email address');
                    return false;
                } else if (!emailRegex.test(email)) {
                    showError(emailInput, emailError, 'Please enter a valid email address');
                    return false;
                } else {
                    showSuccess(emailInput);
                    hideError(emailError);
                    return true;
                }
            }
            
            function validateMessage() {
                const message = messageInput.value.trim();
                if (message === '') {
                    showError(messageInput, messageError, 'Please enter your message');
                    return false;
                } else if (message.length < 10) {
                    showError(messageInput, messageError, 'Message must be at least 10 characters');
                    return false;
                } else if (message.length > 500) {
                    showError(messageInput, messageError, 'Message must be less than 500 characters');
                    return false;
                } else {
                    showSuccess(messageInput);
                    hideError(messageError);
                    return true;
                }
            }
            
            // Helper functions
            function showError(input, errorElement, message) {
                errorElement.textContent = message;
                errorElement.style.display = 'block';
                input.classList.add('input-error');
                input.classList.remove('input-success');
            }
            
            function showSuccess(input) {
                input.classList.remove('input-error');
                input.classList.add('input-success');
            }
            
            function hideError(errorElement) {
                errorElement.style.display = 'none';
            }
            
            function resetForm() {
                form.reset();
                nameInput.classList.remove('input-error', 'input-success');
                emailInput.classList.remove('input-error', 'input-success');
                messageInput.classList.remove('input-error', 'input-success');
                charCount.textContent = '0';
                charCount.style.color = 'var(--gray)';
            }
            
            // Event listeners for real-time validation
            nameInput.addEventListener('blur', validateName);
            emailInput.addEventListener('blur', validateEmail);
            messageInput.addEventListener('blur', validateMessage);
            
            // Form submission
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Validate all fields
                const isNameValid = validateName();
                const isEmailValid = validateEmail();
                const isMessageValid = validateMessage();
                
                // If all valid, show success message
                if (isNameValid && isEmailValid && isMessageValid) {
                    successMessage.style.display = 'block';
                    
                    // Reset form after 5 seconds
                    setTimeout(() => {
                        successMessage.style.display = 'none';
                        resetForm();
                    }, 5000);
                }
            });
        });
