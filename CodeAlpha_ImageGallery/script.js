let images = document.querySelectorAll(".gallery img");
let currentIndex = 0;

function openLightbox(index) {
    currentIndex = index;
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightbox-img").src = images[index].src;
}
function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}
function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    document.getElementById("lightbox-img").src = images[currentIndex].src;
}
function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    document.getElementById("lightbox-img").src = images[currentIndex].src;
}
function filterImages(category) {
    images.forEach(img => {
        if (category === "all" || img.classList.contains(category)) {
            img.style.display = "block";
        } else {
            img.style.display = "none";
        }
    });
}
function searchImages() {
    let input = document.getElementById("searchInput").value.toLowerCase();

    images.forEach(img => {
        let name = img.getAttribute("data-name").toLowerCase();
        if (name.includes(input)) {
            img.style.display = "block";
        } else {
            img.style.display = "none";
        }
    });
}
