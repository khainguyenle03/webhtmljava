function upDate(previewPic) {
    console.log("upDate triggered");
    console.log("alt:", previewPic.alt);
    console.log("src:", previewPic.src);

    const imageDiv = document.getElementById("image");
    imageDiv.innerHTML = previewPic.alt;
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
    const imageDiv = document.getElementById("image");
    imageDiv.style.backgroundImage = "url('')";
    imageDiv.innerHTML = "Hover over an image below to display here.";
}

function addTabFocus() {
    console.log("addTabFocus triggered on page load");

    const images = document.querySelectorAll(".flex img");
    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
    }
}