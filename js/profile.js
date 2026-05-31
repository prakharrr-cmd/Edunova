const user =
JSON.parse(
localStorage.getItem("user")
);

if(user){

document.getElementById("userName")
.innerText =
user.name || "Student";

document.getElementById("userEmail")
.innerText =
user.email || "";

}

document
.getElementById("editProfileBtn")
.addEventListener("click",()=>{

const name =
prompt("Enter New Name");

if(name){

document.getElementById("userName")
.innerText=name;

let userData =
JSON.parse(
localStorage.getItem("user")
);

userData.name=name;

localStorage.setItem(
"user",
JSON.stringify(userData)
);

}

});