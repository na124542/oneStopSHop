
const form = document.querySelector('form');
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const passwordError = document.getElementById('password-error');
const termsError = document.getElementById('terms-error');
const sucessMassage = document.getElementById("message"); 

function isEmailValid(email){
    const validEmai = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return validEmai.test(email);
}

function isPasswordValid(password){
    const ValidPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;
    return ValidPassword.test(password);
}


function resetAllFeedback() {
    sucessMassage.innerHTML = '';
    sucessMassage.style.display = 'none';
    sucessMassage.classList.remove('success-message', 'error-message'); 
    
    nameError.textContent = '';
    emailError.textContent = '';
    passwordError.textContent = '';
    termsError.textContent = '';
}

form.addEventListener("submit", (e)=>{
    e.preventDefault();

  
    resetAllFeedback();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const termsAccepted = document.getElementById('terms-policy').checked;

    let isValid = true;

    if(!isEmailValid(email)){
        emailError.innerHTML = `Email is not valid.`;
        isValid = false;
    }

    if(name.length  < 3 ){
        nameError.innerHTML = `Name must be at least 3 letter.`;
        isValid=false;
    }

    

    if(password.lenght <8){
        passwordError.innerHTML = `password must be strong and at least 8 letter.`;
        isValid= false;}

    else if(!isPasswordValid(password)){
        passwordError.innerHTML = `Password must include at least one uppercase letter, one lowercase letter, and one digit.`;
        isValid= false;

    }

    if (!termsAccepted){
        termsError.innerHTML = `Please accept the terms and conditions.	`;
        isValid = false;
    }

    if(isValid){
        sucessMassage.classList.add("success-message");
        sucessMassage.style.display = "block"
        sucessMassage.innerHTML = `Welcome ${name}`;


            setTimeout(() => {
            form.reset(); 
            resetAllFeedback();
        }, 4000); 
}


}) ;