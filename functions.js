// changes the image depending on the time
function changeImageByTime() {
    const hour = new Date().getHours(); // current hour
    const imageElement = document.querySelector(".image-container img");
    let imageSrc

    // between 6am and 12pm
    if (hour >= 6 && hour < 12) {
        imageSrc = "images/morning.jpg";
    // between 12pm and 6pm
    } else if (hour >= 12 && hour < 18) {
        imageSrc = "images/afternoon.jpg";
    // between 6pm and 6am
    } else {
        imageSrc = "images/evening.jpg";
    }
    imageElement.src = imageSrc;
}

// run when page loads and check every minute
changeImageByTime();
setInterval(changeImageByTime, 60000);