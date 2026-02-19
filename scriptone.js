document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("thankYouMsg").classList.remove("hidden");
    this.reset();
});
