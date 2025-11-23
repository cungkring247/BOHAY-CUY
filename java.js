window.onload = function () {
    setTimeout(() => {
        const loading = document.getElementById("loading");
        loading.style.opacity = "0";

        setTimeout(() => loading.style.display = "none", 500);

    }, 800);
};

document.getElementById("btnMasuk").addEventListener("click", function () {
    alert("⚠️ DILARANG MASUK, ANDA HARUS SCROLL FESNUK ⚠️");
});

const toggle = document.getElementById("themeToggle");
const icon = document.getElementById("themeIcon");
const text = document.getElementById("themeText");

const sunSVG = `
<svg viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2">
    <circle cx="12" cy="12" r="5"></circle>
    <line x1="12" y1="1" x2="12" y2="4"></line>
    <line x1="12" y1="20" x2="12" y2="23"></line>
    <line x1="4.22" y1="4.22" x2="6.34" y2="6.34"></line>
    <line x1="17.66" y1="17.66" x2="19.78" y2="19.78"></line>
    <line x1="1" y1="12" x2="4" y2="12"></line>
    <line x1="20" y1="12" x2="23" y2="12"></line>
    <line x1="4.22" y1="19.78" x2="6.34" y2="17.66"></line>
    <line x1="17.66" y1="6.34" x2="19.78" y2="4.22"></line>
</svg>`;

const moonSVG = `
<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
    <path d="M21 12.8A9 9 0 1111.3 3a7 7 0 009.7 9.8z"></path>
</svg>`;

icon.innerHTML = sunSVG;

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        icon.innerHTML = moonSVG;
        text.textContent = "Mode Terang";
    } else {
        icon.innerHTML = sunSVG;
        text.textContent = "Mode Gelap";
    }
});

