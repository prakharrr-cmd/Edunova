const signupForm =
document.getElementById("signupForm");

if(signupForm){

signupForm.addEventListener(
"submit",
function(e){

e.preventDefault();

const name =
document.getElementById("fullName").value;

const email =
document.getElementById("email").value;

const phone =
document.getElementById("phone").value;

const password =
document.getElementById("password").value;

const confirmPassword =
document.getElementById("confirmPassword").value;

if(password.length < 6){

alert(
"Password must be at least 6 characters."
);

return;

}

if(password !== confirmPassword){

alert(
"Passwords do not match."
);

return;

}

const user = {

name,
email,
phone,
password

};

localStorage.setItem(
"user",
JSON.stringify(user)
);

document.getElementById(
"successBox"
).style.display = "block";

setTimeout(()=>{

window.location.href =
"login.html";

},2000);

});
}

const loginForm =
document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener(
"submit",
function(e){

e.preventDefault();

const email =
document.getElementById("loginEmail").value;

const password =
document.getElementById("loginPassword").value;

const savedUser =
JSON.parse(
localStorage.getItem("user")
);

if(!savedUser){

alert(
"No account found. Please sign up."
);

return;

}

if(
email === savedUser.email &&
password === savedUser.password
){

localStorage.setItem(
"isLoggedIn",
"true"
);

window.location.href =
"dashboard.html";

}
else{

alert(
"Invalid Email or Password"
);

}

});
}