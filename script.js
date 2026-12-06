 // =========================
// PERMANENT DARK THEME
// =========================

document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("dark");
});


// =========================
// BACK TO TOP BUTTON
// =========================

const topBtn = document.getElementById("topBtn");

if (topBtn) {

    window.addEventListener("scroll", function () {

        if (window.pageYOffset > 300) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";
        }

    });

    topBtn.onclick = function () {

        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;

    };

}


// =========================
// COPY EMAIL BUTTON
// =========================

const copyBtn = document.getElementById("copyEmail");

if (copyBtn) {

    copyBtn.addEventListener("click", () => {

        navigator.clipboard.writeText(
            "sambenjoshua@gmail.com"
        );

        copyBtn.innerText = "Copied ✓";

        setTimeout(() => {
            copyBtn.innerText = "Copy Email";
        }, 2000);

    });

}


// =========================
// SCROLL PROGRESS BAR
// =========================

window.addEventListener("scroll", () => {

    let scrollTop =
        document.documentElement.scrollTop;

    let scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    let progress =
        (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar")
        .style.width = progress + "%";

});


// =========================
// SECTION REVEAL ANIMATION
// =========================

const sections =
document.querySelectorAll("section");

const observer =
new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

sections.forEach((section) => {

    section.classList.add("hidden");
    observer.observe(section);

});


// =========================
// OPTIONAL: NAVBAR SHADOW
// =========================

const nav =
document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (!nav) return;

    if (window.scrollY > 50) {

        nav.style.boxShadow =
            "0 4px 20px rgba(0,0,0,0.08)";

    } else {

        nav.style.boxShadow = "none";

    }

});

if (topBtn) {
    if (window.pageYOffset > 300) {
        topBtn.classList.add("show-btn");
    } else {
        topBtn.classList.remove("show-btn");
    }
}


// const texts = [
    // "Java Developer",
    // "Software Engineer",
    // "Backend Devoloper",
    // "Problem Solver"
// ];

// let index = 0;
// let char = 0;

// function type(){

//     if(char < texts[index].length){

//         document.getElementById("typing").innerHTML +=
//         texts[index].charAt(char);

//         char++;

//         setTimeout(type,100);

//     }else{

//         setTimeout(erase,1500);

//     }
// }

// function erase(){

//     if(char > 0){

//         document.getElementById("typing").innerHTML =
//         texts[index].substring(0,char-1);

//         char--;

//         setTimeout(erase,50);

//     }else{

//         index++;

//         if(index >= texts.length){
//             index = 0;
//         }

//         setTimeout(type,300);
//     }
// }

// type();

const roles = [
     "Java Developer",
    "Software Engineer",
    "Backend Devoloper",
    "Problem Solver"
];

let roleIndex = 0;

const roleText =
document.getElementById("role-text");

setInterval(() => {

    roleText.style.opacity = "0";

    setTimeout(() => {

        roleIndex++;

        if(roleIndex >= roles.length){
            roleIndex = 0;
        }

        roleText.textContent =
        roles[roleIndex];

        roleText.style.opacity = "1";

    }, 500);

}, 2500);

const navLinks =
document.querySelectorAll("nav a");

const allSections =
document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

    let current = "";

    allSections.forEach(section=>{

        const sectionTop =
        section.offsetTop - 150;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(
            link.getAttribute("href")
            === "#" + current
        ){

            link.classList.add("active");

        }

    });

});


// =========================
// OPTIONAL: RESUME POPUP
// ========================

const resumeBtn =
document.getElementById("openResume");

const resumeModal =
document.getElementById("resumeModal");

const closeResume =
document.getElementById("closeResume");

if(
    resumeBtn &&
    resumeModal &&
    closeResume
){

    resumeBtn.addEventListener("click",()=>{

        resumeModal.style.display =
        "block";

    });

    closeResume.addEventListener("click",()=>{

        resumeModal.style.display =
        "none";

    });

}

// =========================
// LOADING SCREEN
// =========================

window.addEventListener("load", () => {

    const loader =
    document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 250);

    }, 250);

});

/* ================================
   LIQUID GLASS MOUSE INTERACTION
================================ */

const glassBubbles = document.querySelectorAll(".glass-bubble");

window.addEventListener("pointermove", (event) => {

    const mouseX = event.clientX;
    const mouseY = event.clientY;

    glassBubbles.forEach((bubble) => {

        const rect = bubble.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const dx = mouseX - centerX;
        const dy = mouseY - centerY;

        const distance = Math.sqrt(dx * dx + dy * dy);

        const influence = Math.max(0, 1 - distance / 600);

        const moveX = -dx * influence * 0.15;
        const moveY = -dy * influence * 0.15;

        bubble.style.setProperty("--mouse-x", `${moveX}px`);
        bubble.style.setProperty("--mouse-y", `${moveY}px`);

    });

}, { passive: true });


/* =====================================
   EMAILJS CONTACT FORM
===================================== */

(function () {

    const contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    const statusMessage = document.getElementById("contactStatus");
    const submitButton = contactForm.querySelector(".contact-submit");

    // Initialize EmailJS
    emailjs.init({
        publicKey: "p5S7i5Rm_hUCFoSl_"
    });

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
        statusMessage.textContent = "Sending your message...";
        statusMessage.style.color = "#CBD5E1";

        try {

            await emailjs.sendForm(
                "service_i7fvifn",
                "template_vw3timd",
                contactForm
            );

            statusMessage.textContent =
                "Message sent successfully! I'll get back to you soon.";

            statusMessage.style.color = "#F05A28";

            contactForm.reset();

        } catch (error) {

            console.error("EmailJS Error:", error.status, error.text);

            statusMessage.textContent =
                "Unable to send your message. Please try again or email me directly.";

            statusMessage.style.color = "#F05A28";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Send Message";

        }

    });

})();
