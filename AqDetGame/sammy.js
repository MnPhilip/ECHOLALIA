// Sammy.js — player sprite for AqDetGame

const SAMMY_PATH = "AqDetGame/Senior Project Art/Sammy Davis/";
const SAMMY_DRAW_SIZE = 64;

const sammySprites = {
  idle: loadSammyImage(SAMMY_PATH + "Player Idle.png"),
  walk: loadSammyImage(SAMMY_PATH + "Player Walk.png"),
  jump: loadSammyImage(SAMMY_PATH + "Player Jump.png"),
};

let sammyPose = "idle";
let sammyFacingLeft = false;

function loadSammyImage(src) {
  const img = new Image();
  img.onload = () => {
    if (typeof gameStart !== "undefined" && gameStart) drawActors();
  };
  img.onerror = () => console.error("Could not load Sammy image:", src);
  img.src = src;
  return img;
}

function sammyImageReady(img) {
  return img.complete && img.naturalWidth > 0;
}

function updateSammyPose(moveKeys, dx, dy) {
  if (moveKeys.has("a")) sammyFacingLeft = true;
  if (moveKeys.has("d")) sammyFacingLeft = false;  
  sammyPose = (dx !== 0 || dy !== 0) ? "walk" : "idle";
}

function setSammyIdle() {
  sammyPose = "idle";
}

function drawPlayer() {
  const size = SAMMY_DRAW_SIZE;
  // center the sprite on the rectSize x rectSize hitbox
  const drawX = Math.round(rectX + (rectSize - size) / 2);
  const drawY = Math.round(rectY + (rectSize - size) / 2);
  const sprite = sammySprites[sammyPose];

  // green placeholder until the PNG has loaded
  if (!sammyImageReady(sprite)) {
    playerPH.fillStyle = "green";
    playerPH.fillRect(rectX, rectY, rectSize, rectSize);
    return;
  }

  playerPH.imageSmoothingEnabled = false;  

  if (sammyFacingLeft) {
    playerPH.save();
    playerPH.translate(drawX + size, drawY);
    playerPH.scale(-1, 1);                
    playerPH.drawImage(sprite, 0, 0, size, size);
    playerPH.restore();
  } else {
    playerPH.drawImage(sprite, drawX, drawY, size, size);
  }
}