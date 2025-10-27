document.getAnimations().forEach((animation) => {
  animation.pause();
});
document.getElementsByClassName("active").addEventListener("click", () => {
    document.getAnimations().forEach((animation) => {
        animation.play();
    });
    });