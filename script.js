// =========================
// SCREEN CHANGE
// =========================

function showScreen(number) {

    document
        .querySelectorAll(".screen")
        .forEach(screen => {
            screen.classList.remove("active");
        });

    document
        .getElementById("screen" + number)
        .classList.add("active");
}


// =========================
// YES BUTTONS
// =========================

document
    .getElementById("yes1")
    .addEventListener("click", () => {

        createEffects();
        showScreen(2);

    });


document
    .getElementById("yes2")
    .addEventListener("click", () => {

        createEffects();
        showScreen(3);

    });


document
    .getElementById("yes3")
    .addEventListener("click", () => {

        createEffects();
        showScreen(4);

    });


document
    .getElementById("yes4")
    .addEventListener("click", () => {

        showFinal();

    });


// =========================
// NO BUTTONS
// =========================

document
    .getElementById("no1")
    .addEventListener("click", () => {

        createEffects();
        showScreen(2);

    });


document
    .getElementById("no2")
    .addEventListener("click", () => {

        createEffects();
        showScreen(3);

    });


document
    .getElementById("no3")
    .addEventListener("click", () => {

        createEffects();
        showScreen(4);

    });


// =========================
// LAST NO BUTTON
// =========================

const no4 = document.getElementById("no4");


function moveNoButton() {

    const buttonWidth = no4.offsetWidth;
    const buttonHeight = no4.offsetHeight;

    const maxX = Math.max(
        10,
        window.innerWidth - buttonWidth - 20
    );

    const maxY = Math.max(
        10,
        window.innerHeight - buttonHeight - 20
    );

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    no4.style.position = "fixed";

    no4.style.left = x + "px";
    no4.style.top = y + "px";

    createEffects();
}


// Laptop
no4.addEventListener(
    "mouseover",
    moveNoButton
);


// Phone
no4.addEventListener(
    "touchstart",
    function (event) {

        event.preventDefault();

        moveNoButton();

    }
);


// =========================
// FINAL SCREEN
// =========================

function showFinal() {

    document
        .querySelectorAll(".screen")
        .forEach(screen => {
            screen.classList.remove("active");
        });

    document
        .getElementById("final")
        .classList.add("active");

    createEffects();
    createEffects();
}


// =========================
// HEART + BUTTERFLY EFFECT
// =========================

function createEffects() {

    const emojis = [
        "❤️",
        "💖",
        "🦋",
        "🌸",
        "✨",
        "💕"
    ];

    for (let i = 0; i < 18; i++) {

        const element =
            document.createElement("span");

        element.textContent =
            emojis[
                Math.floor(
                    Math.random() * emojis.length
                )
            ];

        element.style.position = "fixed";

        element.style.left =
            Math.random() * 100 + "vw";

        element.style.top =
            Math.random() * 100 + "vh";

        element.style.fontSize =
            (15 + Math.random() * 22) + "px";

        element.style.pointerEvents = "none";

        element.style.zIndex = "2000";

        element.style.animation =
            "floatAway 2s ease-out forwards";

        document.body.appendChild(element);

        setTimeout(() => {
            element.remove();
        }, 2000);
    }
}


// =========================
// EFFECT ANIMATION
// =========================

const effectStyle =
    document.createElement("style");

effectStyle.innerHTML = `

@keyframes floatAway {

    0% {
        opacity: 1;

        transform:
            translateY(0)
            scale(0.5)
            rotate(0deg);
    }

    100% {
        opacity: 0;

        transform:
            translateY(-180px)
            scale(1.3)
            rotate(360deg);
    }

}

`;

document.head.appendChild(effectStyle);