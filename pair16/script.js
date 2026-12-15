let form = document.querySelector('#nmt-form');
let username = document.querySelector('#username');
let email = document.querySelector('#email');
let subject = document.querySelector('#subject');
let code = document.querySelector('#code');
let terms = document.querySelector('#terms');
let result = document.querySelector('#result');

let expectedCode = 'NP14';

function showError(input, errorId, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    document.querySelector(errorId).textContent = message;
    return false;
}

function showSuccess(input, errorId) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    document.querySelector(errorId).textContent = '';
    return true;
}

function validateUsername() {
    if (username.value.trim().length < 3 || username.value !== username.value.trim()) {
        return showError(username, '#username-error', 'Введіть мінімум 3 символи без пробілів');
    }
    return showSuccess(username, '#username-error');
}

function validateEmail() {
    let at = email.value.indexOf('@');
    let dot = email.value.indexOf('.', at);

    if (email.value.trim() === '' || at < 1 || dot <= at + 1 || dot === email.value.length - 1) {
        return showError(email, '#email-error', 'Введіть правильну електронну пошту');
    }
    return showSuccess(email, '#email-error');
}

function validateSubject() {
    if (subject.value.trim().length < 3 || subject.value !== subject.value.trim()) {
        return showError(subject, '#subject-error', 'Введіть назву предмета мінімум з 3 символів');
    }
    return showSuccess(subject, '#subject-error');
}

function validateCode() {
    if (code.value !== expectedCode) {
        return showError(code, '#code-error', 'Неправильний код. Введіть NP14');
    }
    return showSuccess(code, '#code-error');
}

function validateTerms() {
    if (!terms.checked) {
        return showError(terms, '#terms-error', 'Потрібно погодитися з умовами');
    }
    return showSuccess(terms, '#terms-error');
}

form.addEventListener('submit', function(event) {
    event.preventDefault();
    result.textContent = '';

    let nameOK = validateUsername();
    let emailOK = validateEmail();
    let subjectOK = validateSubject();
    let codeOK = validateCode();
    let termsOK = validateTerms();

    if (nameOK && emailOK && subjectOK && codeOK && termsOK) {
        result.textContent = `Вітаємо, ${username.value}! Заявку на підготовку з предмета ${subject.value} успішно оформлено!`;
        result.style.color = '#55dfbd';
    } else {
        form.querySelector('.invalid').focus();
    }
});

username.addEventListener('input', function() {
    result.textContent = '';
    validateUsername();
});

email.addEventListener('input', function() {
    result.textContent = '';
    validateEmail();
});

subject.addEventListener('input', function() {
    result.textContent = '';
    validateSubject();
});

code.addEventListener('input', function() {
    result.textContent = '';
    validateCode();
});

terms.addEventListener('change', function() {
    result.textContent = '';
    validateTerms();
});
