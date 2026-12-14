let form  = document.querySelector('#register-form');
let username = document.querySelector('#username');
let email = document.querySelector('#email');
let password = document.querySelector('#password');
let confirmPassword = document.querySelector('#confirm-password');
let  terms = document.querySelector('#terms');
let result = document.querySelector('#results');


function showError(input, errorId, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    document.querySelector(errorId).textContent = message;
    return false;
}

function showSuccess(input, errorId, ) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    document.querySelector(errorId).textContent = '';
    return true;
}
// showError(username, '#username-error', 'text');
function validateUsername() {
    if (username.value.length < 2) {
        return showError(username, '#username-error', 'Введіть мінімум два символи');
    }
    return showSuccess(username, '#username-error');
}
function validateEmail() {
    if (email.value.trim() === ''|| !email.checkValidity()) {
        return showError(email, '#email-error', 'Введіть правильну пошту');
    }
    return showSuccess(email, '#email-error');
}

function validatePassword() {
    if (password.value.trim().length < 8) {
        return showError(password, '#password-error', 'Пароль мінімум вісім сиволів')
    }
    return showSuccess(password, '#password-error');
}
function validateConfirmPassword() {
    if (confirmPassword.value === ''|| confirmPassword.value !== password.value) {
        return showError(confirmPassword, '#confirm-error', 'Паролі не збігаються')
    }
    return showSuccess(confirmPassword, '#confirm-error');
}
function validateTerms(){
    if (!terms.checked){
        return showError(terms, '#terms-error', 'необхідно погодиися з умовами');
    }
    return showSuccess(terms, '#terms-error');
}
form.addEventListener('submit', function(event) {
    event.preventDefault();
    result.textContent = '';


    let nameOK = validateUsername();
    let emailOK = validateEmail();
    let passwordOK = validatePassword();
    let confirmOK = validateConfirmPassword();
    let termsOK = validateTerms();

    if(nameOK && emailOK && passwordOK && confirmOK && termsOK){
        result.textContent = `Вітаємо, ${username.value.trim()}! форму успішно заповнено`;
    }
    else{
        form.querySelector('.invalid').focus();
    }

});
username.addEventListener('input', function(event) {
    result.textContent = '';
    validateUsername()
});
email.addEventListener('input', function(event) {
    result.textContent = '';
    validateEmail()
});
password.addEventListener('input', function(event) {
    result.textContent = '';
    validatePassword();
    if(confirmPassword.value === ''|| confirmPassword.classList.contains('invalid')){
    validateConfirmPassword();
    }
})
confirmPassword.addEventListener('input', function(event) {
    result.textContent = '';
    validateConfirmPassword();
})
terms.addEventListener('change', function(event) {
    result.textContent = '';
    validateTerms();
})
let togglePassword = document.querySelector('#toggle-password');

togglePassword.addEventListener('click', function() {
    if (password.type === 'password') {
        password.type = 'text';

    }else {
        password.type = 'password';

    }
})
let strengthBar = document.querySelector('#strength-bar');
let strengthText = document.querySelector('#strength-text');
function updateStrength() {
    let value = password.value;
    let hasDigit = false;
    for (let char of value) {
        if ('0123456789'.includes(char)) {
            hasDigit = true;
        }
    }
    if (value.length === 0) {
        strengthBar.style.width = '0%';
        strengthText.textContent = "Надійність пароля";
    } else if (value.length === 0) {
        strengthBar.style.width = '33%';
        strengthText.textContent = 'Слабкий'
        strengthBar.style.backgroundColor = '#fb7185';
    } else if (value.length < 12 || hasDigit) {
        strengthBar.style.width = '66%';
        strengthText.textContent = "середній"
        strengthBar.style.backgroundColor = '#e88402';
    } else {
        strengthBar.style.width = '100%';
        strengthText.textContent = "Надійний";
        strengthBar.style.backgroundColor = '#00ff46';
    }
}
password.addEventListener('input', updateStrength);