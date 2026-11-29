/* Layout for Level 5 items */
function createBarrier5(canvas) {
    const barriers = [
        [ //screen 0 
            { //bottom barrier (deep water)
                x: 0,
                y: canvas.height - SEAWEED_SIZE,
                width: canvas.width,
                height: SEAWEED_SIZE,
                color: "DarkBlue"
            },
            { //top barrier (seaweed)
                x: 0,
                y: 0,
                width: canvas.width,
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { //right barrier (seaweed)
                x: canvas.width - SEAWEED_SIZE,
                y: 0,
                width: SEAWEED_SIZE,
                height: canvas.height,
                color: "SeaGreen"
            },
            { // left barrier (seaweed)
                x: 0,
                y: 0,
                width: SEAWEED_SIZE,
                height: canvas.height - 250,
                color: "SeaGreen"
            },
            { // inner-left barrier 
                x: 600,
                y: 0,
                width: SEAWEED_SIZE,
                height: canvas.height,
                color: "SeaGreen"
            },
            { // middle divider 
                x: 1100,
                y: 0,
                width: SEAWEED_SIZE,
                height: canvas.height - 500,
                color: "SeaGreen"
            },
            { // Destroyed by first signal Flare
                x: canvas.width * 0.5,
                y: 600,
                width: 60,
                height: 400,
                color: "Black"
            },
            { // Destroyed by second signal Flare
                x: canvas.width * 0.6,
                y: 0,
                width: 60,
                height: 400,
                color: "Black"
            },
            { // rock blocks (furthest right)
                x: canvas.width * 0.5,
                y: 10,
                width: SEAWEED_SIZE * 2,
                height: 400,
                color: "white"
            },
            { //rock block (2nd from right)
                x: canvas.width * 0.5,
                y: 380,
                width: canvas.width * .4,
                height: 70,
                color: "white"
            },
            { //rock block (3rd from right)
                x: canvas.width * 0.33,
                y: canvas.height * 0.49,
                width: canvas.width * 0.57,
                height: 90,
                color: "white"
            },
            { // rock block (top left)
                x: canvas.width * 0.5,
                y: canvas.height * 0.31,
                width: canvas.width,
                height: SEAWEED_SIZE + 20,
                color: "white"
            },
            { //rock block (middle left)
                x: canvas.width * 0.4,
                y: canvas.height - 380,
                width: canvas.width,
                height: SEAWEED_SIZE,
                color: "white"
            },
            { // seaweed barrier (bottom left)
                x: SEAWEED_SIZE,
                y: canvas.height - 100,
                width: 550,
                height: 50,
                color: "SeaGreen"
            }
        ],
        [ //screen 1
            { //top barrier (seaweed)
                x: 0,
                y: 0,
                width: canvas.width,
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { //bottom barrier (rock)
                x: 0,
                y: canvas.height - SEAWEED_SIZE,
                width: canvas.width,
                height: SEAWEED_SIZE,
                color: "SlateGrey"
            },
            { //left barrier (seaweed)
                x: 0,
                y: 0,
                width: SEAWEED_SIZE,
                height: canvas.height - 200,
                color: "SeaGreen"
            },
            { //right barrier (seaweed)
                x: canvas.width - SEAWEED_SIZE,
                y: 0,
                width: SEAWEED_SIZE,
                height: canvas.height,
                color: "SeaGreen"
            },
            { //middle rock (for B -> C puddle)
                x: canvas.width - 1250,
                y: canvas.height - 300,
                width: 1210,
                height: SEAWEED_SIZE,
                color: "SlateGrey"

            },
            { //left rock (blocking main area from end of screen)
                x: canvas.width - 1250,
                y: canvas.height - 680,
                width: SEAWEED_SIZE,
                height: 650,
                color: "SlateGrey"

            },
            { // rock block (middle in the B -> C section)
                x: canvas.width - 700,
                y: canvas.height - 180,
                width: 50,
                height: 50,
                color: "SlateGrey"
            },
            { // rock block (bottom of A -> B section) 
                x: canvas.width - 1210,
                y: canvas.height - 480,
                width: 550,
                height: SEAWEED_SIZE,
                color: "SlateGrey"
            },
            { // rock block (right side of A -> B section) 
                x: canvas.width - 700,
                y: canvas.height - 680,
                width: SEAWEED_SIZE,
                height: 240,
                color: "SlateGrey"
            },
            { // deep water block (right barrier for A puddle) 
                x: canvas.width - 400,
                y: canvas.height - 680,
                width: SEAWEED_SIZE,
                height: 240,
                color: "DarkBlue"
            },
            { // Deep water block (bottom side of A puddle) 
                x: canvas.width - 660,
                y: canvas.height - 480,
                width: 265,
                height: SEAWEED_SIZE,
                color: "DarkBlue"
            },
            { // Deep water block (end of level push block)
                x: canvas.width - 1380,
                y: canvas.height - 430,
                width: 100,
                height: 100,
                color: "DarkBlue"
            },
            { // Deep water block (for push block in A -> B section)
                x: canvas.width - 800,
                y: canvas.height - 550,
                width: PUSH_ROCK_SIZE,
                height: PUSH_ROCK_SIZE,
                color: "DarkBlue"
            },

        ],
        [ //screen 2
            { // top barrier (seaweed)
                x: 0,
                y: 0,
                width: canvas.width,
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { // bottom barrier (deep water)
                x: 0,
                y: canvas.height - SEAWEED_SIZE,
                width: canvas.width,
                height: SEAWEED_SIZE,
                color: "DarkBlue"
            },
            { // left barrier (seaweed)
                x: 0,
                y: canvas.height - 550,
                width: SEAWEED_SIZE,
                height: canvas.height,
                color: "SeaGreen"
            },
            { // right barrier (seaweed)
                x: canvas.width - SEAWEED_SIZE,
                y: 0,
                width: SEAWEED_SIZE,
                height: canvas.height,
                color: "SlateGrey"
            },
            { // rock block (left from spawn point)
                x: canvas.width - 400,
                y: canvas.height - 680,
                width: SEAWEED_SIZE * 2,
                height: 300,
                color: "SlateGrey"
            },
            { // seaweed block (top of puddle B)
                x: canvas.width - 340,
                y: canvas.height - 230,
                width: 300,
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { // seaweed block (top of puddle B)
                x: canvas.width - 340,
                y: canvas.height - 230,
                width: SEAWEED_SIZE,
                height: 100,
                color: "SeaGreen"
            },
            { // rock block (top main block to exit)
                x: canvas.width - 1150,
                y: canvas.height - 680,
                width: SEAWEED_SIZE,
                height: 400,
                color: "SlateGrey"
            },
            { // rock block (destoryable block to exit) 
                x: canvas.width - 1150,
                y: canvas.height - 275,
                width: SEAWEED_SIZE,
                height: 50,
                color: "SlateGrey"
            },
            { // rock block (bottom main block to exit) 
                x: canvas.width - 1150,
                y: canvas.height - 220,
                width: SEAWEED_SIZE,
                height: 180,
                color: "SlateGrey"
            },
            { // seaweed block (to the right of rocket A)
                x: canvas.width - 850,
                y: canvas.height - 220,
                width: SEAWEED_SIZE,
                height: 180,
                color: "SeaGreen"
            },
            { // deep water block (middle of main area)
                x: canvas.width - 1110,
                y: canvas.height - 420,
                width: 710,
                height: 100,
                color: "DarkBlue"
            },
            { // rock block(bottom of rocket A)
                x: canvas.width - 1110,
                y: canvas.height - 550,
                width: 300,
                height: SEAWEED_SIZE,
                color: "SlateGrey"
            },
            { // rock block (right of rocket A)
                x: canvas.width - 810,
                y: canvas.height - 680,
                width: SEAWEED_SIZE,
                height: 170,
                color: "SlateGrey"
            },
        ]
    ];
    return barriers;
}

function createJumpPuddle5(canvas) {
    // Enter here
    const jumpPuddles = [
        [
            {
                x: canvas.width * 0.3,
                y: canvas.height * 0.05,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "cyan",
                id: "A1", //connecting puddles together
                partnerId: "A2" 
            },
            {
                x: canvas.width * 0.03,
                y: canvas.height * 0.05,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "green",
                id: "A2", //connecting puddles together
                partnerId: "A1" 
            },
            {
                x: canvas.width * 0.55,
                y: canvas.height * 0.05,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "B1", //connecting puddles together
                partnerId: "B2" 
            },
            {
                x: canvas.width * 0.15,
                y: canvas.height * 0.05,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "red",
                id: "B2", //connecting puddles together
                partnerId: "B1" 
            }
        ]

    ];
    return jumpPuddles;
}

function createWaterCurrents5(canvas) {
    const waterCurrents = [
        [ //screen 0
            {//current 1 - top
                x: 1700,
                y: 400,
                width: canvas.width * .5,
                height: 200,
                color: "LightBlue",
                CURRENT_TYPE: "strong",
            },
            { //current 2 - middle
                x: 1100,
                y: 640,
                width: canvas.width * .65,
                height: 300,
                color: "LightBlue",
                CURRENT_TYPE: "strong",
            },
            { //Inter mediary
                x: canvas.width * 0.9,
                y: 640,
                width: 300,
                height: 500,
                color: "LightBlue",
                CURRENT_TYPE: "strong",
            },
            { //current 3 - bottom
                x: canvas.width * 0.4,
                y: canvas.height - 880,
                width: canvas.width * 0.7,
                height: 500,
                color: "LightBlue",
                CURRENT_TYPE: "strong",
            }
        ],
        [ //Screen 1
            { // current 1 (bottom middle)
                x: canvas.width - 1200,
                y: canvas.height - 250,
                width: canvas.width - 300,
                height: 200,
                color: "LightBlue",
                CURRENT_TYPE: "strong",
            }
        ],
        [] //none
    ];
    return waterCurrents;
}

function createInteractables5(canvas) {
    const interactableItems = [
        [ //screen 0
            { //Progression Flare
                x: canvas.width * 0.45,
                y: 75,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "red",
                type: signalFlare,
                activated: false
            },
            { //Shortcut Flare
                x: canvas.width * 0.45,
                y: canvas.height - 200,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "red",
                type: signalFlare,
                activated: false
            },
            { //Only Pushblock for screen 1
                x: canvas.width * 0.09,
                y: 300,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "SlateGrey",
                type: pushBlock,
                activated: false
            }
        ],
        [ //screen 1
            { //bubble
                x: canvas.width - 1100,
                y: canvas.height - 400,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "aqua",
                type: bubble,
                activated: false
            },
            { // push block (end of level push block)
                x: canvas.width - 1350,
                y: canvas.height - 480,
                width: PUSH_ROCK_SIZE,
                height: PUSH_ROCK_SIZE,
                color: "Silver",
                type: pushBlock,
                activated: false
            },
            { // push block (for push block in A -> B section)
                x: canvas.width - 800,
                y: canvas.height - 600,
                width: PUSH_ROCK_SIZE,
                height: PUSH_ROCK_SIZE,
                color: "Silver",
                type: pushBlock,
                activated: false
            },
        ],
        [//screen 2
            { // rocket A
                x: canvas.width - 1000,
                y: canvas.height - 125,
                width: rectSize,
                height: rectSize,
                color: "red",
                type: signalFlare,
                activated: false
            },
            { // rocket B
                x: canvas.width - 950,
                y: canvas.height - 615,
                width: rectSize,
                height: rectSize,
                color: "red",
                type: signalFlare,
                activated: false
            },
        ]
    ];
    return interactableItems;
}

function createEnemies5(canvas) {
    const enemies = [
        [ //screen 0
            { //Enemy numubers based on how the player first interacts with them
                // (ex first enemy in level the player reaches is #1)
                //enemy 1
                x: window.innerWidth * 0.89,
                y: 450,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 2
                x: window.innerWidth * 0.78,
                y: 550,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 3
                x: window.innerWidth * 0.67,
                y: 450,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 4
                x: window.innerWidth * 0.56,
                y: 550,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //SECOND WAVE, enemy 5
                x: window.innerWidth * 0.4,
                y: window.innerHeight * 0.45,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 6
                x: window.innerWidth * 0.37,
                y: window.innerHeight * 0.44,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 7
                x: window.innerWidth * 0.34,
                y: window.innerHeight * 0.46,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 8 - Second Current
                x: window.innerWidth * 0.55,
                y: window.innerHeight * 0.35,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 9
                x: window.innerWidth * 0.55,
                y: window.innerHeight * 0.45,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 10
                x: window.innerWidth * 0.7,
                y: window.innerHeight * 0.45,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 11
                x: window.innerWidth * 0.7,
                y: window.innerHeight * 0.4,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 10
                x: window.innerWidth * 0.85,
                y: window.innerHeight * 0.35,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 11
                x: window.innerWidth * 0.85,
                y: window.innerHeight * 0.4,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //WAVE THREE - E 12
                x: window.innerWidth * 0.96,
                y: window.innerHeight * 0.55,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 13
                x: window.innerWidth * 0.94,
                y: window.innerHeight * 0.45,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 14
                x: window.innerWidth * 0.94,
                y: window.innerHeight * 0.5,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //THIRD CURRENT, enemy 15
                x: window.innerWidth * 0.8,
                y: window.innerHeight * 0.7,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 6
                x: window.innerWidth * 0.74,
                y: window.innerHeight * 0.6,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 7
                x: window.innerWidth * 0.68,
                y: window.innerHeight * 0.57,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 8
                x: window.innerWidth * 0.86,
                y: window.innerHeight * 0.76,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 9
                x: window.innerWidth * 0.65,
                y: window.innerHeight * 0.9,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 10
                x: window.innerWidth * 0.6,
                y: window.innerHeight * 0.7,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 11
                x: window.innerWidth * 0.5,
                y: window.innerHeight * 0.7,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 10
                x: window.innerWidth * 0.6,
                y: window.innerHeight * 0.75,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 11
                x: window.innerWidth * 0.45,
                y: window.innerHeight * 0.6,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 10
                x: window.innerWidth * 0.55,
                y: window.innerHeight * 0.6,
                width: ENEMY_SIZE+100,
                height: ENEMY_SIZE+100,
                color: "purple"
            },
            { //enemy 11
                x: window.innerWidth * 0.38,
                y: window.innerHeight * 0.56,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 10
                x: window.innerWidth * 0.4,
                y: window.innerHeight * 0.75,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 11
                x: window.innerWidth * 0.35,
                y: window.innerHeight * 0.58,
                width: ENEMY_SIZE+80,
                height: ENEMY_SIZE+80,
                color: "purple"
            }
        ],
        [
            { //enemy 1
                x: window.innerWidth - 1200,
                y:window.innerHeight - 605,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 2
                x: window.innerWidth - 1125,
                y:window.innerHeight - 605,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 3
                x: window.innerWidth - 1050,
                y:window.innerHeight - 605,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 4
                x: window.innerWidth - 975,
                y:window.innerHeight - 605,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 5
                x: window.innerWidth - 900,
                y:window.innerHeight - 605,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 6
                x: window.innerWidth - 400,
                y:window.innerHeight - 100,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 7
                x: window.innerWidth - 400,
                y:window.innerHeight - 150,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 8
                x: canvas.width - 700,
                y: canvas.height - 250,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 9
                x: canvas.width - 1000,
                y: canvas.height - 250,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 10
                x: canvas.width - 1000,
                y: canvas.height - 100,
                width: 50,
                height: 50,
                color: "purple"
            },
        ],
        [ //screen 2
            { // enemy 1 (next to rocket A)
                x: canvas.width - 600,
                y: canvas.height - 300,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 2 (middle of main area)
                x: canvas.width - 200,
                y: canvas.height - 100,
                width: 50,
                height: 50,
                color: "purple"
            },
            { // enemy 3 (bottom left of main area)
                x: canvas.width - 750,
                y: canvas.height - 200,
                width: 50,
                height: 50,
                color: "purple"
            },
            { // enemy 4 (furthest left of enemy row)
                x: canvas.width - 750,
                y: canvas.height - 550,
                width: 50,
                height: 50,
                color: "purple"
            },
            { // enemy 5 (second furthest left of enemy row)
                x: canvas.width - 680,
                y: canvas.height - 550,
                width: 50,
                height: 50,
                color: "purple"
            },
            { // enemy 6 (middle of enemy row, meant to be killed by rocket A)
                x: canvas.width - 610,
                y: canvas.height - 550,
                width: 50,
                height: 50,
                color: "purple"
            },
            { // enemy 7 (second right of enemy row)
                x: canvas.width - 540,
                y: canvas.height - 550,
                width: 50,
                height: 50,
                color: "purple"
            },
            { // enemy 7 (furthest right of enemy row)
                x: canvas.width - 470,
                y: canvas.height - 550,
                width: 50,
                height: 50,
                color: "purple"
            },
            { // enemy 8 (in exit area)
                x: canvas.width - 1300,
                y: canvas.height - 450,
                width: 50,
                height: 50,
                color: "purple"
            },
            {
                x: canvas.width - 1350,
                y: canvas.height - 275,
                width: 50,
                height: 50,
                color: "purple"
            }
        ]
    ];
    return enemies;
}

function populateSaves5(canvas){
    const lvl5Saves = [
        {
            screen: 0,
            x: canvas.innerWidth,
            y: canvas.innerHeight - 125,
        },
        {
            screen: 1,
            x: canvas.innerWidth - 175,
            y: canvas.innerHeight - 450,
        },
        {
            screen: 2,
            x: canvas.innerWidth - 175,
            y: canvas.innerHeight - 600,
        },
    ]
    return lvl5Saves;
}
