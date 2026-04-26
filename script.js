function toggleMusic() {
    let music = document.getElementById("bgMusic");
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}

function showSection(section) {
    // hide all
    document.getElementById("home").style.display = "none";
    document.getElementById("pretty").style.display = "none";
    document.getElementById("chaotic").style.display = "none";

    // show selected
    const active = document.getElementById(section);

    if (section === "home") {
        active.style.display = "flex";  // 🔥 THIS FIXES YOUR ISSUE
    } else {
        active.style.display = "block";
    }
}
// 🎉 CONFETTI + TEXT ON LOAD
window.onload = function () {
    startConfetti();
    showBirthdayText();

    setTimeout(() => {
        stopConfetti();
        hideBirthdayText();
    }, 4000);
};

/* 💖 TEXT */
function showBirthdayText() {
    const text = document.getElementById("birthdayText");
    text.style.animation = "popText 1s ease forwards";
}

function hideBirthdayText() {
    const text = document.getElementById("birthdayText");
    text.style.animation = "fadeOut 1s ease forwards";
}

/* 🎉 CONFETTI */
let confetti = [];
let canvas = document.getElementById("confetti");
let ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function startConfetti() {
    for (let i = 0; i < 150; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 6 + 2,
            d: Math.random() * 10,
            color: `hsl(${Math.random() * 360}, 100%, 70%)`
        });
    }
    drawConfetti();
}

function drawConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confetti.forEach(c => {
        ctx.fillStyle = c.color;
        ctx.fillRect(c.x, c.y, c.r, c.r);
    });

    updateConfetti();
    requestAnimationFrame(drawConfetti);
}

function updateConfetti() {
    confetti.forEach(c => {
        c.y += 2;
        c.x += Math.sin(c.d);

        if (c.y > canvas.height) {
            c.y = -10;
            c.x = Math.random() * canvas.width;
        }
    });
}

function stopConfetti() {
    confetti = [];
}