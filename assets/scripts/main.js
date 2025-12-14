// Theme Modal
const themeModal = document.querySelector(".theme-modal");
const btnActiveTheme = document.querySelector("#btn-theme");
const btnAllTheme = document.querySelectorAll("menu .theme")

document.body.classList.add(localStorage.getItem("theme") || "theme-1");
btnActiveTheme.classList.add(localStorage.getItem("theme") || "theme-1");

btnActiveTheme.onclick = () => {
    themeModal.classList.toggle("hidden");
}

for (const btnEachTheme of btnAllTheme) {
    btnEachTheme.onclick = () => {
        btnActiveTheme.classList.remove(btnActiveTheme.classList[1]);
        document.body.classList.remove(document.body.classList[0]);
        document.body.classList.add(btnEachTheme.classList[1]);
        btnActiveTheme.classList.add(btnEachTheme.classList[1]);
        localStorage.setItem("theme", btnEachTheme.classList[1])
    }
}

// Menu Hamburger - Mobile Navbar
const btnMenuHamburger = document.querySelector('.menu-hamburger')
const navbar = document.querySelector(".menu-container nav")


btnMenuHamburger.addEventListener("click", () => {
    navbar.classList.toggle('on-screen')
})
