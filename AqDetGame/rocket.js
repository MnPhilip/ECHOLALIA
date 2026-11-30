// rocket.js — Signal Flare (rocket) + Flare Landing Pad

const ROCKET_PATH = "AqDetImport/Rocket Tile/";
const PAD_PATH = "AqDetImport/Rocket Landing Zone/";

const FLARE_FRAME_MS = 100;

function loadRocketImg(src) {
    const img = new Image();
    img.src = encodeURI(src);
    img.onload = () => {
        if (gameStart) redrawLevel();
    };
    img.onerror = () => console.warn("rocket.js: could not load " + src);
    return img;
}

function rocketImgReady(img) {
    return img && img.complete && img.naturalWidth > 0;
}

const flareUnlitImg = loadRocketImg(ROCKET_PATH + "Signal Flare Unlit.png");
const flareLitImgs = [];
for (let i = 1; i <= 8; i++) {
    flareLitImgs.push(loadRocketImg(ROCKET_PATH + `Signal Flare Lit ${i}.png`));
}

const padInactiveImg = loadRocketImg(PAD_PATH + "Flare Pad Inactive.png");
const padEmptyImg    = loadRocketImg(PAD_PATH + "Flare Pad Empty.png");
const padActiveImg   = loadRocketImg(PAD_PATH + "Flare Pad Active.png");
const padActiveImgs = [];
for (let i = 1; i <= 4; i++) {
    padActiveImgs.push(loadRocketImg(PAD_PATH + `Flare Pad Active ${i}.png`));
}

const flarePad = {
    screen: 0,
    x: 400,
    y: 400,
    width: 120,
    height: 60,
    state: "inactive",
    frame: 0
};

let flareFrame = 0;
let flareAnimId = null;

function drawSignalFlare(d) {
    const img = d.lit
        ? flareLitImgs[flareFrame % flareLitImgs.length]
        : flareUnlitImg;

    if (rocketImgReady(img)) {
        lvlLayout.drawImage(img, d.x, d.y, d.width, d.height);
    } else {
        lvlLayout.fillStyle = d.color;
        lvlLayout.fillRect(d.x, d.y, d.width, d.height);
    }
}

function drawFlarePad() {
    if (currentScreen !== flarePad.screen) return;

    let img = padInactiveImg;
    if (flarePad.state === "landing") {
        img = padActiveImgs[Math.min(flarePad.frame, padActiveImgs.length - 1)];
    } else if (flarePad.state === "active") {
        img = padActiveImg;
    }

    if (rocketImgReady(img)) {
        lvlLayout.drawImage(img, flarePad.x, flarePad.y, flarePad.width, flarePad.height);
    }
}

function redrawLevel() {
    lvlLayout.clearRect(0, 0, lvlCanvas.width, lvlCanvas.height);
    drawBarriers();
    drawInteractables();
    drawJumpPuddles();
    drawWaterCurrents();
}

function startFlareAnimation() {
    if (flareAnimId !== null) return;
    let last = 0;

    function step(t) {
        if (!gameStart) {
            flareAnimId = null;
            return;
        }

        if (t - last > FLARE_FRAME_MS) {
            last = t;
            flareFrame++;

            if (flarePad.state === "landing") {
                flarePad.frame++;
                if (flarePad.frame >= padActiveImgs.length) {
                    flarePad.state = "active";
                }
            }
            redrawLevel();
        }
        flareAnimId = requestAnimationFrame(step);
    }
    flareAnimId = requestAnimationFrame(step);
}

function resetFlarePad() {
    flarePad.state = "inactive";
    flarePad.frame = 0;
    flareFrame = 0;
}

window.addEventListener("flareSent", () => {
    const flare = interactableItems[currentScreen][currObj];
    if (flare) flare.lit = true;
    startFlareAnimation();
    window.dispatchEvent(new Event("flareLanded"));
});

window.addEventListener("flareLanded", () => {
    flarePad.state = "landing";
    flarePad.frame = 0;
});