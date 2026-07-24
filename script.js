//============================
// Back To Top
//============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

};

//============================
// Navbar Shadow
//============================

const navbar=document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

if(window.scrollY>50){

navbar.style.boxShadow="0 10px 30px rgba(0,0,0,.3)";

}else{

navbar.style.boxShadow="none";

}

});
//============================
// Mobile Menu
//============================

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".navbar ul");

menuBtn.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});
//============================
// Scroll Animation
//============================

const elements=document.querySelectorAll(
".subject-card,.review-card,.stat-box,.feature,.about,.book-section"
);

const reveal=()=>{

elements.forEach(el=>{

const top=el.getBoundingClientRect().top;

const windowHeight=window.innerHeight;

if(top<windowHeight-120){

el.style.opacity="1";
el.style.transform="translateY(0)";

}

});

}

elements.forEach(el=>{

el.style.opacity="0";
el.style.transform="translateY(50px)";
el.style.transition=".8s";

});

window.addEventListener("scroll",reveal);

reveal();
//============================
// FAQ
//============================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item=>{

    const btn = item.querySelector(".faq-question");

    btn.addEventListener("click",()=>{

        item.classList.toggle("active");

    });

});