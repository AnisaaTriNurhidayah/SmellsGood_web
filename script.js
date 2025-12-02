// FLOATING SPARKLES
const sparkles = document.getElementById("sparkles");

setInterval(() => {
    const dot = document.createElement("div");
    dot.className = "spark";

    const size = Math.random() * 6 + 3;
    dot.style.width = size + "px";
    dot.style.height = size + "px";

    dot.style.left = Math.random() * window.innerWidth + "px";
    dot.style.top = Math.random() * window.innerHeight + "px";

    dot.style.background = "rgba(255, 182, 193, 0.6)";
    dot.style.position = "absolute";
    dot.style.borderRadius = "50%";
    dot.style.filter = "blur(1px)";
    dot.style.animation = "fade 2s linear forwards";

    sparkles.appendChild(dot);

    setTimeout(() => dot.remove(), 2000);
}, 200);

