document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const passwordInput = document.getElementById('password');

    // Validation patterns
    const patterns = {
        name: /^[a-zA-Z\s]{3,30}$/,
        email: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
        phone: /^\d{10}$/,
        password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/ // At least 8 chars, 1 uppercase, 1 lowercase, 1 number
    };

    const errorMessages = {
        name: 'Name must be 3-30 characters and contain only letters.',
        email: 'Please enter a valid email address.',
        phone: 'Phone number must be exactly 10 digits.',
        password: 'Password must be at least 8 chars, incl. 1 uppercase, 1 lowercase, 1 number.'
    };

    function validateInput(input, regex, errorId, errorMsg) {
        const errorElement = document.getElementById(errorId);
        const isValid = regex.test(input.value);

        if (input.value.trim() === '') {
            errorElement.textContent = 'This field is required';
            input.classList.add('invalid');
            input.classList.remove('valid');
            return false;
        } else if (!isValid) {
            errorElement.textContent = errorMsg;
            input.classList.add('invalid');
            input.classList.remove('valid');
            return false;
        } else {
            errorElement.textContent = '';
            input.classList.remove('invalid');
            input.classList.add('valid');
            return true;
        }
    }

    // Real-time validation
    nameInput.addEventListener('input', () => validateInput(nameInput, patterns.name, 'nameError', errorMessages.name));
    emailInput.addEventListener('input', () => validateInput(emailInput, patterns.email, 'emailError', errorMessages.email));
    phoneInput.addEventListener('input', () => validateInput(phoneInput, patterns.phone, 'phoneError', errorMessages.phone));
    passwordInput.addEventListener('input', () => validateInput(passwordInput, patterns.password, 'passwordError', errorMessages.password));

    // Blur validation
    nameInput.addEventListener('blur', () => validateInput(nameInput, patterns.name, 'nameError', errorMessages.name));
    emailInput.addEventListener('blur', () => validateInput(emailInput, patterns.email, 'emailError', errorMessages.email));
    phoneInput.addEventListener('blur', () => validateInput(phoneInput, patterns.phone, 'phoneError', errorMessages.phone));
    passwordInput.addEventListener('blur', () => validateInput(passwordInput, patterns.password, 'passwordError', errorMessages.password));

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const isNameValid = validateInput(nameInput, patterns.name, 'nameError', errorMessages.name);
        const isEmailValid = validateInput(emailInput, patterns.email, 'emailError', errorMessages.email);
        const isPhoneValid = validateInput(phoneInput, patterns.phone, 'phoneError', errorMessages.phone);
        const isPasswordValid = validateInput(passwordInput, patterns.password, 'passwordError', errorMessages.password);

        if (isNameValid && isEmailValid && isPhoneValid && isPasswordValid) {
            const successMsg = document.getElementById('successMessage');
            successMsg.textContent = 'Registration Successful! Welcome to Codveda.';
            form.reset();
            document.querySelectorAll('input').forEach(input => input.classList.remove('valid'));
            setTimeout(() => {
                successMsg.textContent = '';
            }, 3000);
        }
    });
});
