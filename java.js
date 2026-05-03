const photoCard = document.getElementById('photoCard');
const photoPopup = document.getElementById('photoPopup');
const closePopup = document.querySelector('.close-popup');

// Double Tap Logic
photoCard.addEventListener('dblclick', function() {
    photoPopup.style.display = 'flex';
});

// Close Button Logic
closePopup.onclick = function() {
    photoPopup.style.display = 'none';
};

// Window-te click korleo bondho hobe
window.onclick = function(event) {
    if (event.target == photoPopup) {
        photoPopup.style.display = 'none';
    }
};
// Browser auto-play block korle eii script kaj korbe
window.addEventListener('click', function() {
    const audio = document.getElementById('bgMusic');
    if (audio.paused) {
        audio.play().catch(error => {
            console.log("Autoplay was prevented. Please interact with the page.");
        });
    }
}, { once: true }); // 'once: true' mane eita sudhu prothom click-ei kaj korbe
const musicBtn = document.getElementById('musicToggle');
const audio = document.getElementById('bgMusic');

musicBtn.addEventListener('click', function() {
    if (audio.paused) {
        audio.play();
        this.innerText = "Pause Music";
    } else {
        audio.pause();
        this.innerText = "Play Music";
    }
});
document.addEventListener('click', function() {
    var audio = document.getElementById('bgMusic');
    audio.play().catch(function(error) {
        console.log("Browser music play korte badha dicche:", error);
    });
}, { once: true }); // Sudhu prothom click-e kaj korbe
