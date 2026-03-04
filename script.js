window.addEventListener("scroll", function () {
    const header = document.querySelector(".newsroom-header");
    if (window.scrollY > 10) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});