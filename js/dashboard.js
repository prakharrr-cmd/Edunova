// AUTH CHECK

if(localStorage.getItem("isLoggedIn") !== "true"){

window.location.href = "login.html";

}

// USER INFO

const user =
JSON.parse(localStorage.getItem("user"));

if(user){

document.getElementById(
"username"
).innerText =
`Hello, ${user.name}`;

}

// DARK MODE

const toggle =
document.getElementById(
"themeToggle"
);

toggle.addEventListener("click",()=>{

document.body.classList.toggle(
"dark"
);

localStorage.setItem(
"dashboardTheme",
document.body.classList.contains(
"dark"
)
);

});

if(
localStorage.getItem(
"dashboardTheme"
) === "true"
){

document.body.classList.add(
"dark"
);

}

// LOGOUT

document.getElementById(
"logoutBtn"
).addEventListener("click",()=>{

localStorage.removeItem(
"isLoggedIn"
);

window.location.href =
"login.html";

});

// PROGRESS CHART

const progressCtx =
document.getElementById(
"progressChart"
);

new Chart(progressCtx,{

type:"line",

data:{

labels:[
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],

datasets:[{

label:"Study Hours",

data:[
2,
4,
3,
6,
5,
7,
8
],

borderWidth:3,

tension:.4

}]

},

options:{
responsive:true
}

});

// ATTENDANCE CHART

const attendanceCtx =
document.getElementById(
"attendanceChart"
);

new Chart(attendanceCtx,{

type:"doughnut",

data:{

labels:[
"Present",
"Absent"
],

datasets:[{

data:[
90,
10
]

}]

},

options:{
responsive:true
}

});