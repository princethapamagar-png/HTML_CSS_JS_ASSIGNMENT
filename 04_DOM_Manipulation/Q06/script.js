let showingCat = true;
document.getElementById("changeImage").addEventListener("click", () => {
  const image = document.getElementById("animalImage");
  showingCat = !showingCat;
  image.src = showingCat
    ? "https://placehold.co/300x180?text=Cat"
    : "https://placehold.co/300x180?text=Dog";
  image.alt = showingCat ? "Cat" : "Dog";
});
