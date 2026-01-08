const images = document.querySelectorAll(".gallery-item img");
const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightbox-img");
const closeBtn = document.querySelector(".close");

lightbox.style.display = "none";

images.forEach((img) => {
    img.addEventListener("click", () => {
        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
        console.log(lightboxImg.src);
        downloadBtn.href = img.src;
        const fileName = img.src.split("/").pop().split("?")[0]; 
        downloadBtn.setAttribute("download", fileName);
    });
});

closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
})

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = "none";
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        lightbox.style.display = "none";
    }
});