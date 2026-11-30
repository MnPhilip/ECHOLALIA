// bubble.js — bubble sprite for AqDetGame

const BUBBLE_ART_PATH = "AqDetGame/Senior Project Art/";

const BUBBLE_SHADOW_OFFSET_X = 0;
const BUBBLE_SHADOW_OFFSET_Y = 10;

const BUBBLE_SMALL_AT = 7;

function loadBubbleImage(file) {
  const img = new Image();
  img.onload = () => {
    if (typeof gameStart !== "undefined" && gameStart) {
      lvlLayout.clearRect(0, 0, lvlCanvas.width, lvlCanvas.height);
      drawBarriers();
      drawInteractables();
      drawJumpPuddles();
      drawWaterCurrents();
      drawActors();
    }
  };
  img.onerror = () => console.error("Could not load bubble image:", BUBBLE_ART_PATH + file);
  img.src = BUBBLE_ART_PATH + file;
  return img;
}

function bubbleImageReady(img) {
  return img.complete && img.naturalWidth > 0;
}

const bubbleSprites = {
  normal: {
    body:   loadBubbleImage("Bubble Tile/Bubble.png"),
    shadow: loadBubbleImage("Bubble Shadow/Bubble Shadow.png"),
  },
  small: {
    body:   loadBubbleImage("Bubble Tile/Bubble Small.png"),
    shadow: loadBubbleImage("Bubble Shadow/Bubble Small Shadow.png"),
  },
  squished: {
    body:   loadBubbleImage("Bubble Tile/Bubble Squished.png"),
    shadow: loadBubbleImage("Bubble Shadow/Bubble Squished Shadow.png"),
  },
};

// normal: Sitting still, or riding and not moving
// squished: Riding and just moved this frame
// small : Riding and about to pop
function getBubbleLook(obj) {
  if (!obj.activated) return "normal";

  if (typeof bubbleCounter !== "undefined" && bubbleCounter <= BUBBLE_SMALL_AT) {
    return "small";
  }

  // squish if the bubble moved since it was last drawn
  const moved = obj._lastDrawX !== undefined &&
                (obj._lastDrawX !== obj.x || obj._lastDrawY !== obj.y);
  return moved ? "squished" : "normal";
}


function drawBubbleImage(ctx, img, obj, offsetX, offsetY) {
  ctx.drawImage(img, obj.x + offsetX, obj.y + offsetY, obj.width, obj.height);
}

// Level canvas: every bubble's shadow, plus the body of idle bubbles.
function drawBubbleOnLevel(obj) {
  const look = bubbleSprites[getBubbleLook(obj)];

  if (!bubbleImageReady(look.body)) {
    lvlLayout.fillStyle = obj.color;
    lvlLayout.fillRect(obj.x, obj.y, obj.width, obj.height);
    return;
  }

  lvlLayout.save();
  lvlLayout.imageSmoothingEnabled = false;

  if (bubbleImageReady(look.shadow)) {
    drawBubbleImage(lvlLayout, look.shadow, obj, BUBBLE_SHADOW_OFFSET_X, BUBBLE_SHADOW_OFFSET_Y);
  }

  // the active bubble's body is drawn over Sammy
  if (!obj.activated) {
    drawBubbleImage(lvlLayout, look.body, obj, 0, 0);
  }

  lvlLayout.restore();
}

// Player canvas: the bubble Sammy is inside, drawn on top of him.
// Called from drawActors() in AqDetGame.js, after drawPlayer().
function drawActiveBubble() {
  if (!interactActive || currObj < 0) return;

  const items = interactableItems && interactableItems[currentScreen];
  const obj = items && items[currObj];
  if (!obj || obj.type != bubble || !obj.activated) return;

  const look = bubbleSprites[getBubbleLook(obj)];

  if (bubbleImageReady(look.body)) {
    playerPH.save();
    playerPH.imageSmoothingEnabled = false;
    drawBubbleImage(playerPH, look.body, obj, 0, 0);
    playerPH.restore();
  }

  // remember where we drew it, to detect movement next frame
  obj._lastDrawX = obj.x;
  obj._lastDrawY = obj.y;
}