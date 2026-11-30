const links = document.querySelectorAll("nav a");
const sections = document.querySelectorAll(".page-section");
links.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        links.forEach(function(item) {
        item.classList.remove("active");
    });

    link.classList.add("active");

        sections.forEach(function(section) {
            section.classList.remove("active");
        });

        const target = document.querySelector(link.getAttribute("href"));

        target.classList.add("active");

    });

});
document.getElementById("mybutton").onclick = function() {

    alert("Welcome to my Portfolio!");

    sections.forEach(function(section) {
        section.classList.remove("active");
    });

    document.getElementById("contact").classList.add("active");

    links.forEach(function(link) {
        link.classList.remove("active");
    });

    document.querySelector('nav a[href="#contact"]').classList.add("active");

};

