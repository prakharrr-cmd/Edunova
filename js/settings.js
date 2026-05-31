const themeSwitch =
document.getElementById("themeSwitch");

if(
localStorage.getItem("darkMode")
==="true"
){

themeSwitch.checked=true;

document.body.style.background=
"#0F172A";

document.body.style.color=
"white";

}

themeSwitch.addEventListener("change",()=>{

if(themeSwitch.checked){

localStorage.setItem(
"darkMode",
true
);

document.body.style.background=
"#0F172A";

document.body.style.color=
"white";

}else{

localStorage.setItem(
"darkMode",
false
);

document.body.style.background=
"#F8FAFC";

document.body.style.color=
"black";

}

});

document
.getElementById("saveSettings")
.addEventListener("click",()=>{

const settings = {

darkMode:
themeSwitch.checked,

emailNotifications:
document.getElementById(
"emailNotifications"
).checked,

assignmentAlerts:
document.getElementById(
"assignmentAlerts"
).checked

};

localStorage.setItem(
"userSettings",
JSON.stringify(settings)
);

alert(
"Settings Saved Successfully"
);

});