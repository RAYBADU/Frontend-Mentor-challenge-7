const shareIcon = document.getElementById("share-icon");
const shareCard = document.getElementById("share-card");

// EventListeners
shareIcon.addEventListener("mouseover", () => {
  shareCard.style.display = "flex";
});

document.addEventListener("click", () => {
  shareCard.style.display = "none";
});
