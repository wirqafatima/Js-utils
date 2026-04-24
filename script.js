const loginForm = document.getElementById('loginForm');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const loginBtn = document.getElementById('loginBtn'); 
        console.log(loginForm);
        console.log(emailInput);
        console.log(passwordInput);
        console.log(loginBtn);
const emailDisplay = document.getElementById("emailDisplay");
const passwordDisplay = document.getElementById("passwordDisplay");

// Show email on screen as user types
emailInput.addEventListener("input", function (e) {
  emailDisplay.textContent = emailInput.value;
});

// Show password on screen as user typess
passwordInput.addEventListener("input", function (e) {
  passwordDisplay.textContent = passwordInput.value;
});


        