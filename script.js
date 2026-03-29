// DARK MODE TOGGLE
const toggleBtn = document.getElementById("darkModeToggle");

toggleBtn.addEventListener("click", () => {

    // cek tema sekarang
    const currentTheme = document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {
        // balik ke light
        document.documentElement.removeAttribute("data-theme");
        toggleBtn.textContent = "🌙";
    } else {
        // aktifkan dark mode
        document.documentElement.setAttribute("data-theme", "dark");
        toggleBtn.textContent = "☀️";
    }

});

// AUTO YEAR (FOOTER)
document.getElementById("year").textContent =
    new Date().getFullYear();

// NAVBAR ACTIVE LINK
const links = document.querySelectorAll(".nav-link");

links.forEach(link => {
    link.addEventListener("click", function () {

        // hapus semua active
        links.forEach(l => l.classList.remove("active"));

        // tambahkan ke yang diklik
        this.classList.add("active");

    });
});