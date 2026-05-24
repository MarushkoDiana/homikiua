/* CUSTOM CURSOR */

const cursor =
document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{

cursor.style.left =
e.clientX + "px";

cursor.style.top =
e.clientY + "px";

});

/* SCROLL */

function scrollCatalog(){

document
.getElementById("catalog")
.scrollIntoView({
behavior:"smooth"
});

}

/* FAVORITE */

function favorite(btn){

btn.innerHTML =
'<i class="fa-solid fa-check"></i>';

btn.style.background =
"linear-gradient(to right,#16a34a,#22c55e)";

btn.disabled = true;

}

/* REGISTER */

function register(event){

event.preventDefault();

alert("✅ Реєстрація успішна!");

}

/* STATS */

const counters =
document.querySelectorAll("[data-target]");

counters.forEach(counter=>{

const updateCounter = ()=>{

const target =
+counter.getAttribute("data-target");

const current =
+counter.innerText;

const increment =
target / 80;

if(current < target){

counter.innerText =
Math.ceil(current + increment);

setTimeout(updateCounter,20);

}else{

counter.innerText =
target;

}

};

updateCounter();

});

/* THEME */

const themeBtn =
document.getElementById("themeToggle");

themeBtn.onclick = ()=>{

document.body.classList.toggle("light-theme");

if(document.body.classList.contains("light-theme")){

themeBtn.innerHTML =
'<i class="fa-solid fa-sun"></i>';

}else{

themeBtn.innerHTML =
'<i class="fa-solid fa-moon"></i>';

}

};