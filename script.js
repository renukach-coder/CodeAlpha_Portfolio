// =====================================
// Typing Animation
// =====================================

const typing = document.getElementById("typing");

const words = [

    "Frontend Developer",

    "Web Designer",

    "JavaScript Developer",

    "React Learner"

];

let wordIndex = 0;

let charIndex = 0;

let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent = currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;

        }

    } else {

        typing.textContent = currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 60 : 120);

}

typeEffect();


// =====================================
// Projects Data
// Future lo ikkade new project add cheyyachu
// =====================================

const projects = [

    {

        title: "Image Gallery",

        image: "images/gallery.png",

        description: "Responsive image gallery with filters, lightbox and animations.",

        github: "https://github.com/renukach-coder/CodeAlpha_Image-Gallery",

        demo: "https://renukach-coder.github.io/CodeAlpha_Image-Gallery/"

    },

    {

        title: "Calculator",

        image: "images/calculator.png",

        description: "Modern calculator with scientific functions and responsive UI.",

        github: "https://github.com/renukach-coder/CodeAlpha_Calculator",

        demo: "https://renukach-coder.github.io/CodeAlpha_Calculator/"

    },

    {

        title: "Music Player",

        image: "images/music-player.png",

        description: "A responsive music player featuring playlist management, autoplay, playback controls, and progress tracking built using HTML, CSS and JavaScript.",

        github: "https://github.com/renukach-coder/CodeAlpha_Music-Player",

        demo: "https://renukach-coder.github.io/CodeAlpha_Music-Player/"

    },

    {

    title: "ProNet - LinkedIn Style",

    image: "images/pronet.png",

    description: "A LinkedIn-inspired professional networking website featuring a modern responsive UI, profile layout, navigation, and social feed experience built using HTML, CSS and JavaScript.",

    github: "https://github.com/renukach-coder/ProNet-linkedinStyle",

    demo: "https://renukach-coder.github.io/ProNet-linkedinStyle/home.html"

    },

    {
    title: "Foodie Delight",

    image: "images/foodie-delight.png",

    description: "A modern and responsive restaurant website featuring an elegant food menu, chef highlights, online table reservation, customer testimonials, and visually appealing sections built using HTML, CSS and JavaScript.",

    github: "https://github.com/renukach-coder/Foodie-Delight",

    demo: "https://renukach-coder.github.io/Foodie-Delight/"
    },
    
    {
    title: "Delivro - Food Delivery Website",

    image: "images/delivro.png",

    description: "A modern and responsive food delivery website featuring delicious menu sections, featured dishes, online ordering interface, customer testimonials, and an engaging user experience built using HTML, CSS and JavaScript.",

    github: "https://github.com/renukach-coder/Delivro-",

    demo: "https://renukach-coder.github.io/Delivro-/"
    },


    {
    title: "Movie Script Tool",

    image: "images/movie-script-tool.png",

    description: "A custom movie script management tool developed to simplify workflow for my father, an Assistant Director in the film industry. It features script organization, scene management, production planning, and an intuitive interface built using HTML, CSS and JavaScript.",

    github: "https://github.com/renukach-coder/movie-script-tool",

    demo: "https://renukach-coder.github.io/movie-script-tool/"
   },

   {
    title: "Personal Portfolio",

    image: "images/portfolio.png",

    description: "A modern and responsive personal portfolio website showcasing my skills, projects, certifications, and contact information with smooth animations and an intuitive user interface built using HTML, CSS and JavaScript.",

    github: "https://github.com/renukach-coder/CodeAlpha_Portfolio",

    demo: "https://renukach-coder.github.io/CodeAlpha_Portfolio/"
},

    // add like this future projects unlimited

//     {

// title:"Weather App",

// image:"images/weather.png",

// description:"Weather App using OpenWeather API.",

// github:"https://github.com/yourusername/weather-app",

// demo:"https://your-demo-link.com"

// }

];


// =====================================
// Create Project Cards Automatically
// =====================================

const projectContainer = document.getElementById("projects-container");

projects.forEach(project => {

    projectContainer.innerHTML += `

    <div class="project-card">

        <img src="${project.image}" alt="${project.title}">

        <div class="project-content">

            <h3>${project.title}</h3>

            <p>${project.description}</p>

            <div class="project-links">

                <a href="${project.github}" target="_blank">

                    GitHub

                </a>

                <a href="${project.demo}" target="_blank">

                    Live Demo

                </a>

            </div>

        </div>

    </div>

    `;

});


// =====================================
// Scroll Progress Bar
// =====================================

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    const totalHeight =

        document.documentElement.scrollHeight -

        document.documentElement.clientHeight;

    const progress =

        (window.scrollY / totalHeight) * 100;

    progressBar.style.width = progress + "%";

});


// =====================================
// Scroll To Top Button
// =====================================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// =====================================
// Mobile Menu
// =====================================

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("show");

});

// =====================================
// Close Menu After Click
// =====================================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

    });

});

// =====================================
// Active Navbar
// =====================================

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// =====================================
// Reveal Animation
// =====================================

const revealElements = document.querySelectorAll(".section");

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const revealTop = element.getBoundingClientRect().top;

        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {

            element.classList.add("visible");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// =====================================
// Current Year
// =====================================

const footer = document.querySelector("footer p");

footer.innerHTML = `© ${new Date().getFullYear()} Renu | Made with ❤️ using HTML, CSS & JavaScript`;

console.log("Portfolio Loaded Successfully 🚀");