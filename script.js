// 1. Scroll Animations (Intersection Observer)
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-element');
        }
    });
}, { threshold: 0.1 });

const hiddenElements = document.querySelectorAll('.hidden-element');
hiddenElements.forEach((el) => observer.observe(el));


// 2. Dark/Light Mode Toggle
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    if (document.body.classList.contains('light-mode')) {
        themeBtn.innerText = '🌙 Dark Mode';
    } else {
        themeBtn.innerText = '☀️ Light Mode';
    }
});


// 3. Form Validation Logic
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

function showError(input, message) {
    const formControl = input.parentElement;
    formControl.className = 'form-group error';
    const small = formControl.querySelector('small');
    small.innerText = message;
}

function showSuccess(input) {
    const formControl = input.parentElement;
    formControl.className = 'form-group success';
}

function checkEmail(input) {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (re.test(input.value.trim())) {
        showSuccess(input);
        return true;
    } else {
        showError(input, 'Email is not valid');
        return false;
    }
}

function checkRequired(inputArr) {
    let isValid = true;
    inputArr.forEach(function(input) {
        if (input.value.trim() === '') {
            showError(input, `${input.id.charAt(0).toUpperCase() + input.id.slice(1)} is required`);
            isValid = false;
        } else {
            showSuccess(input);
        }
    });
    return isValid;
}

// Intercept the submit button click
form.addEventListener('submit', function(e) {
    // Run the validation checks
    let isRequiredValid = checkRequired([nameInput, emailInput, messageInput]);
    let isEmailValid = checkEmail(emailInput);

    // If any validation fails, stop the form from sending
    if (!isRequiredValid || !isEmailValid) {
        e.preventDefault(); 
    }
    // If it passes, we do NOT prevent default. 
    // The browser will automatically send the data to the Web3Forms action URL.
});