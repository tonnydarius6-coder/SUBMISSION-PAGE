    const photo = document.getElementById("profilePhoto");
    const photoButton = document.getElementById("photoButton");
    const photoSources = [photo.getAttribute("src"), photo.dataset.alternateSrc];
    const photoDescriptions = [
      "Gadi Tonny Darius smiling in a light blue shirt",
      "Gadi Tonny Darius wearing a navy jacket"
    ];
    let activePhoto = 0;

    function showPhoto(direction) {
      activePhoto = (activePhoto + direction + photoSources.length) % photoSources.length;
      photo.src = photoSources[activePhoto];
      photo.alt = photoDescriptions[activePhoto];
    }

    photoButton.addEventListener("click", () => showPhoto(1));
    document.querySelectorAll("[data-photo-direction]").forEach((button) => {
      button.addEventListener("click", () => {
        showPhoto(button.dataset.photoDirection === "previous" ? -1 : 1);
      });
    });
