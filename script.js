
/* =================================
   1. GALLERY IMAGE COLLECTION
================================= */


const images = [
    // ANIMALS
    {
        src: "images/animals/deer.jpg",
        title: "Deer",
        category: "animals"
    },
    {
        src: "images/animals/dog.jpg",
        title: "Dog",
        category: "animals"
    },
    {
        src: "images/animals/elephant.jpg",
        title: "Elephant",
        category: "animals"
    },
    {
        src: "images/animals/panda.jpg",
        title: "Panda",
        category: "animals"
    },
    {
        src: "images/animals/lion.jpg",
        title: "Lion",
        category: "animals"
    },
    {
        src: "images/animals/tiger.jpg",
        title: "Tiger",
        category: "animals"
    },

    // ARCHITECTURE
    {
        src: "images/architecture/building.jpeg",
        title: "Building",
        category: "architecture"
    },
    {
        src: "images/architecture/burj_khalifa.jpg",
        title: "Burj Khalifa",
        category: "architecture"
    },
    {
        src: "images/architecture/gatewayofindia.jpg",
        title: "Gateway of India",
        category: "architecture"
    },
    {
        src: "images/architecture/taj_mahal.jpeg",
        title: "Taj Mahal",
        category: "architecture"
    },

    // NATURE
    {
        src: "images/nature/beach.jpg",
        title: "Beach",
        category: "nature"
    },
    {
        src: "images/nature/flower_scenery.jpg",
        title: "Flower Scenery",
        category: "nature"
    },
    {
        src: "images/nature/forest.jpg",
        title: "Forest",
        category: "nature"
    },
    {
        src: "images/nature/lakes.jpg",
        title: "Lakes",
        category: "nature"
    },
    {
        src: "images/nature/mountains.jpg",
        title: "Mountains",
        category: "nature"
    },

    // TRAVEL
    {
        src: "images/travel/mountain_travel_view.jpg",
        title: "Mountain Travel View",
        category: "travel"
    },
    {
        src: "images/travel/temple_solo_travel_pic.jpg",
        title: "Temple Solo Travel",
        category: "travel"
    },
    {
        src: "images/travel/temple_travel_view.jpg",
        title: "Temple Travel View",
        category: "travel"
    }
];




/* =================================
   2. DISPLAY GALLERY IMAGES
================================= */

const galleryGrid = document.getElementById("gallery-grid");

let currentImages = [];
let currentIndex = 0;

function displayImages(imageList) {

    galleryGrid.innerHTML = "";

    currentImages = imageList;

    imageList.forEach((image, index) => {

        const imageCard = document.createElement("div");

        imageCard.classList.add("gallery-item");

        imageCard.innerHTML = `
        <img src="${image.src}" alt="${image.title}" loading="lazy">
        `;

        // Open image when clicked
        imageCard.addEventListener("click", () => {
            openLightbox(index);
        });

        galleryGrid.appendChild(imageCard);

    });

}

// Display all images when the page loads
displayImages(images);

/* =================================
   3. CATEGORY FILTER FUNCTIONALITY
================================= */

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        // Highlight the selected button
        button.classList.add("active");

        // Get selected category
        const selectedCategory = button.dataset.category;

        // Filter images
        if (selectedCategory === "all") {

            displayImages(images);

        } else {

            const filteredImages = images.filter((image) => {
                return image.category === selectedCategory;
            });

            displayImages(filteredImages);
        }

    });

});


/* =================================
   4. LIGHTBOX FUNCTIONALITY
================================= */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const imageCaption = document.getElementById("image-caption");
const imageCounter = document.getElementById("image-counter");

const closeBtn = document.getElementById("close-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");


// Open Lightbox
function openLightbox(index) {

    currentIndex = index;

    updateLightbox();

    lightbox.showModal();

}


// Update Image
function updateLightbox() {

    const image = currentImages[currentIndex];

    lightboxImage.src = image.src;
    lightboxImage.alt = image.title;

    imageCaption.textContent = image.title;

    imageCounter.textContent =
        `${currentIndex + 1} / ${currentImages.length}`;

}


// Next Image
function showNextImage() {

    currentIndex++;

    if (currentIndex >= currentImages.length) {
        currentIndex = 0;
    }

    updateLightbox();

}


// Previous Image
function showPreviousImage() {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = currentImages.length - 1;
    }

    updateLightbox();

}

// Close Lightbox with animation
function closeLightbox() {

    if (!lightbox.open || lightbox.classList.contains("closing")) {
        return;
    }

    lightbox.classList.add("closing");

    function finishClose(event) {

        if (event.animationName !== "lightboxClose") {
            return;
        }

        lightbox.close();
        lightbox.classList.remove("closing");

        lightbox.removeEventListener("animationend", finishClose);
    }

    lightbox.addEventListener("animationend", finishClose);
}


// Button Events
closeBtn.addEventListener("click", closeLightbox);

nextBtn.addEventListener("click", showNextImage);

prevBtn.addEventListener("click", showPreviousImage);

/* =================================
   5. KEYBOARD NAVIGATION
================================= */

document.addEventListener("keydown", (event) => {

    // Check whether Lightbox is open
    if (!lightbox.open) return;

    // Right arrow: Next image
    if (event.key === "ArrowRight") {
        showNextImage();
    }

    // Left arrow: Previous image
    if (event.key === "ArrowLeft") {
        showPreviousImage();
    }

    // Escape: Close Lightbox
    if (event.key === "Escape") {
        closeLightbox();
    }

});

/* =================================
   6. HANDLE NATIVE ESCAPE ACTION
================================= */

lightbox.addEventListener("cancel", (event) => {

    // Prevent the browser from closing immediately
    event.preventDefault();

    // Close using our smooth animation
    closeLightbox();

});
