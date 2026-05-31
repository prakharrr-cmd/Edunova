const courses = [

{
id:1,
title:"Complete Web Development",
category:"Web Development",
price:2999,
rating:4.9,
instructor:"Sarah Johnson",
image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085"
},

{
id:2,
title:"Artificial Intelligence",
category:"AI",
price:4999,
rating:4.8,
instructor:"Michael Chen",
image:"https://images.unsplash.com/photo-1677442136019-21780ecad995"
},

{
id:3,
title:"Data Structures",
category:"Programming",
price:2499,
rating:4.9,
instructor:"David Smith",
image:"https://images.unsplash.com/photo-1515879218367-8466d910aaa4"
},

{
id:4,
title:"UI UX Design",
category:"Design",
price:1999,
rating:4.7,
instructor:"Emma Watson",
image:"https://images.unsplash.com/photo-1558655146-9f40138edfeb"
},

{
id:5,
title:"Advanced React",
category:"Web Development",
price:3499,
rating:4.9,
instructor:"Alex Brown",
image:"https://images.unsplash.com/photo-1461749280684-dccba630e2f6"
},

{
id:6,
title:"Machine Learning",
category:"AI",
price:5999,
rating:5.0,
instructor:"Kevin Lee",
image:"https://images.unsplash.com/photo-1507146426996-ef05306b995a"
}

];

const grid = document.getElementById("courseGrid");

let page = 1;
const perPage = 6;

function renderCourses(data){

if(!grid) return;

grid.innerHTML = "";

data.slice(
(page-1)*perPage,
page*perPage
).forEach(course=>{

grid.innerHTML += `

<div
class="course-card"
onclick="openCourse(${course.id})"
>

<img src="${course.image}">

<div class="course-content">

<h3>${course.title}</h3>

<p>${course.instructor}</p>

<p>⭐ ${course.rating}</p>

<h4 class="price">
₹${course.price}
</h4>

</div>

</div>

`;

});

}

renderCourses(courses);

window.openCourse = function(id){

localStorage.setItem("selectedCourse",id);

window.location.href =
"course-details.html";

};

const searchInput =
document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener("keyup",()=>{

const value =
searchInput.value.toLowerCase();

const filtered = courses.filter(c=>

c.title.toLowerCase().includes(value)

);

renderCourses(filtered);

});

}

const categoryFilter =
document.getElementById("categoryFilter");

if(categoryFilter){

categoryFilter.addEventListener("change",()=>{

const category =
categoryFilter.value;

if(category==="all"){

renderCourses(courses);

return;

}

renderCourses(

courses.filter(
c=>c.category===category
)

);

});

}

const sortFilter =
document.getElementById("sortFilter");

if(sortFilter){

sortFilter.addEventListener("change",()=>{

let sorted = [...courses];

if(sortFilter.value==="rating"){

sorted.sort(
(a,b)=>b.rating-a.rating
);

}

if(sortFilter.value==="priceLow"){

sorted.sort(
(a,b)=>a.price-b.price
);

}

if(sortFilter.value==="priceHigh"){

sorted.sort(
(a,b)=>b.price-a.price
);

}

renderCourses(sorted);

});

}

const prevBtn =
document.getElementById("prevBtn");

const nextBtn =
document.getElementById("nextBtn");

const pageNumber =
document.getElementById("pageNumber");

if(prevBtn){

prevBtn.onclick=()=>{

if(page>1){

page--;
pageNumber.innerText=page;
renderCourses(courses);

}

};

}

if(nextBtn){

nextBtn.onclick=()=>{

page++;
pageNumber.innerText=page;
renderCourses(courses);

};

}

const courseTitle =
document.getElementById("courseTitle");

if(courseTitle){

const id =
Number(
localStorage.getItem(
"selectedCourse"
)
);

const course =
courses.find(c=>c.id===id);

document.getElementById("courseTitle")
.innerText=course.title;

document.getElementById("courseInstructor")
.innerText=
"Instructor: "+course.instructor;

document.getElementById("courseRating")
.innerText=
course.rating;

document.getElementById("coursePrice")
.innerText=
"₹"+course.price;

document.getElementById("courseImage")
.src=course.image;

}

document
.querySelectorAll(".module-btn")
.forEach(btn=>{

btn.addEventListener("click",()=>{

const content =
btn.nextElementSibling;

content.style.display=
content.style.display==="block"
? "none"
: "block";

});

});

const enrollBtn =
document.getElementById("enrollBtn");

if(enrollBtn){

enrollBtn.addEventListener("click",()=>{

alert(
"Successfully Enrolled!"
);

});

}