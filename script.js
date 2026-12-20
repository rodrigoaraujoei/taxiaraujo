var nameError = document.getElementById('name-error');
var phoneError = document.getElementById('phone-error');
var emailError = document.getElementById('email-error');
var messageError = document.getElementById('message-error');
var submitError = document.getElementById('submit-error');

// Messages come from i18n/<lang>.json ("form" section), injected by build-i18n.mjs.
var T = window.I18N_FORM || {};
function msg(key, fallback){
    return T[key] || fallback;
}

function validateName(){
    var name = document.getElementById('contact-name').value;

    if(name.length == 0){
        nameError.innerHTML = msg('nameRequired', 'Name is required');
        return false;
    }
    if(!name.match(/^[A-Za-z]*\s{1}[A-Za-z]*$/)){
        nameError.innerHTML = msg('nameFull', 'Write full Name');
        return false;
    }
    nameError.innerHTML = '<i class="fa fa-solid fa-check fa-beat" style="--fa-animation-duration: 2s;"></i>';
    return true;
}

function validatePhone(){
    var phone = document.getElementById('contact-phone').value;

    if(phone.length == 0){
        phoneError.innerHTML = msg('phoneRequired', 'Phone is required');
        return false;
    }
    if(phone.length !== 10){
        phoneError.innerHTML = msg('phoneLength', 'Phone no should be 10 digits');
        return false;
    }
    if(!phone.match(/^[0-9]{10}$/)){
        phoneError.innerHTML = msg('phoneDigits', 'Only Digits');
        return false;
    }
    phoneError.innerHTML = '<i class="fa fa-solid fa-check fa-beat" style="--fa-animation-duration: 2s;"></i>';
    return true;
}

function validateEmail(){
    var email = document.getElementById('contact-email').value;

    if(email.length == 0){
        emailError.innerHTML = msg('emailRequired', 'Email is required');
        return false;
    }
    if(!email.match(/^[A-Za-z\._\-[0-9]*[@][A-Za-z]*[\.][a-z]{2,4}$/)){
        emailError.innerHTML = msg('emailInvalid', 'Email Invalid');
        return false;
    }
    emailError.innerHTML = '<i class="fa fa-solid fa-check fa-beat" style="--fa-animation-duration: 2s;"></i>';
    return true;
}

function validateMessage(){
    var message = document.getElementById('contact-message').value;
    var required = 10;
    var left = required - message.length;

    if(left > 0){
        messageError.innerHTML = msg('messageMore', '{n} more characters required').replace('{n}', left);
        return false;
    }
    messageError.innerHTML = '<i class="fa fa-solid fa-check fa-beat" style="--fa-animation-duration: 2s;"></i>';
    return true;
}

function validateForm(){
    var message = document.getElementById('contact-message').value;
    var required = 10;
    var left = required - message.length;

    if(!validateName() || !validatePhone() || !validateEmail() || !validateMessage()){
        submitError.innerHTML = msg('fixErrors', 'Please fix error to submit');
        submitError.style.display = 'blocked';
        setTimeout(function(){submitError.style.display = 'none';}, 3000);
        return false;
    }
}
