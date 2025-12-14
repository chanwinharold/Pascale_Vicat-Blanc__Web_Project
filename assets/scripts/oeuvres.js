// Works (Oeuvres) Page
const books = document.querySelectorAll(".works-container li")
const bgBlur = document.querySelector(".bg-blur")

for (const book of books) {
    book.onclick = () => {
        bgBlur.classList.toggle("hidden");
        book.classList.toggle("box-glimpse");
    }
}