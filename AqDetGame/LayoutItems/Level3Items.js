/* Layout for Level 3 items */
function createBarrier3(canvas) {
    const barriers = [
        [ //screen 0 
            { //bottom barrier (deep water)
                x: 0,
                y: window.GAME_HEIGHT - SEAWEED_SIZE,
                width: window.GAME_WIDTH,
                height: SEAWEED_SIZE,
                color: "DarkBlue"
            },
            { //top barrier (seaweed)
                x: 0,
                y: 0,
                width: window.GAME_WIDTH,
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { //right barrier (seaweed)
                x: window.GAME_WIDTH - SEAWEED_SIZE,
                y: 0,
                width: SEAWEED_SIZE,
                height: window.GAME_HEIGHT,
                color: "SeaGreen"
            },
            { // left barrier (seaweed)
                x: 0,
                y: 0,
                width: SEAWEED_SIZE,
                height: window.GAME_HEIGHT - 250,
                color: "SeaGreen"
            },
            { // deep water (player crosses over)
                x: SEAWEED_SIZE,
                y: window.GAME_HEIGHT - 475,
                width: 625,
                height: 200,
                color: "DarkBlue"
            },
            { // rock blocks (furthest right)
                x: window.GAME_WIDTH - 300,
                y: window.GAME_HEIGHT - 575,
                width: SEAWEED_SIZE * 2,
                height: 575,
                color: "SlateGrey"
            },
            { //rock block (2nd from right)
                x: window.GAME_WIDTH - 550,
                y: window.GAME_HEIGHT - 682,
                width: SEAWEED_SIZE * 2,
                height: window.GAME_HEIGHT / 1.45,
                color: "SlateGrey"
            },
            { //rock block (3rd from right)
                x: window.GAME_WIDTH - 800,
                y: window.GAME_HEIGHT - 575,
                width: SEAWEED_SIZE * 2,
                height: 575,
                color: "SlateGrey"
            },
            { // rock block (top left)
                x: SEAWEED_SIZE,
                y: window.GAME_HEIGHT - 500,
                width: SEAWEED_SIZE * 10,
                height: SEAWEED_SIZE,
                color: "SlateGrey"
            },
            { //rock block (middle left)
                x: SEAWEED_SIZE + 200,
                y: window.GAME_HEIGHT - 275,
                width: SEAWEED_SIZE * 10.5,
                height: SEAWEED_SIZE,
                color: "SlateGrey"
            },
            { // seaweed barrier (bottom left)
                x: SEAWEED_SIZE,
                y: window.GAME_HEIGHT - 100,
                width: 550,
                height: 50,
                color: "SeaGreen"
            }
        ],
        [ //screen 1
            { //top barrier (seaweed)
                x: 0,
                y: 0,
                width: window.GAME_WIDTH,
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { //bottom barrier (rock)
                x: 0,
                y: window.GAME_HEIGHT - SEAWEED_SIZE,
                width: window.GAME_WIDTH,
                height: SEAWEED_SIZE,
                color: "SlateGrey"
            },
            { //left barrier (seaweed)
                x: 0,
                y: 0,
                width: SEAWEED_SIZE,
                height: window.GAME_HEIGHT - 200,
                color: "SeaGreen"
            },
            { //right barrier (seaweed)
                x: window.GAME_WIDTH - SEAWEED_SIZE,
                y: 0,
                width: SEAWEED_SIZE,
                height: window.GAME_HEIGHT,
                color: "SeaGreen"
            },
            { //middle rock (for B -> C puddle)
                x: window.GAME_WIDTH - 1250,
                y: window.GAME_HEIGHT - 300,
                width: 1210,
                height: SEAWEED_SIZE,
                color: "SlateGrey"

            },
            { //left rock (blocking main area from end of screen)
                x: window.GAME_WIDTH - 1250,
                y: window.GAME_HEIGHT - 680,
                width: SEAWEED_SIZE,
                height: 650,
                color: "SlateGrey"

            },
            { // rock block (middle in the B -> C section)
                x: window.GAME_WIDTH - 700,
                y: window.GAME_HEIGHT - 180,
                width: 50,
                height: 50,
                color: "SlateGrey"
            },
            { // rock block (bottom of A -> B section) 
                x: window.GAME_WIDTH - 1210,
                y: window.GAME_HEIGHT - 480,
                width: 550,
                height: SEAWEED_SIZE,
                color: "SlateGrey"
            },
            { // rock block (right side of A -> B section) 
                x: window.GAME_WIDTH - 700,
                y: window.GAME_HEIGHT - 680,
                width: SEAWEED_SIZE,
                height: 240,
                color: "SlateGrey"
            },
            { // deep water block (right barrier for A puddle) 
                x: window.GAME_WIDTH - 400,
                y: window.GAME_HEIGHT - 680,
                width: SEAWEED_SIZE,
                height: 240,
                color: "DarkBlue"
            },
            { // Deep water block (bottom side of A puddle) 
                x: window.GAME_WIDTH - 660,
                y: window.GAME_HEIGHT - 480,
                width: 265,
                height: SEAWEED_SIZE,
                color: "DarkBlue"
            },
            { // Deep water block (end of level push block)
                x: window.GAME_WIDTH - 1380,
                y: window.GAME_HEIGHT - 430,
                width: 100,
                height: 100,
                color: "DarkBlue"
            },
            { // Deep water block (for push block in A -> B section)
                x: window.GAME_WIDTH - 800,
                y: window.GAME_HEIGHT - 550,
                width: PUSH_ROCK_SIZE,
                height: PUSH_ROCK_SIZE,
                color: "DarkBlue"
            },

        ],
        [ //screen 2
            { // top barrier (seaweed)
                x: 0,
                y: 0,
                width: window.GAME_WIDTH,
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { // bottom barrier (deep water)
                x: 0,
                y: window.GAME_HEIGHT - SEAWEED_SIZE,
                width: window.GAME_WIDTH,
                height: SEAWEED_SIZE,
                color: "DarkBlue"
            },
            { // left barrier (seaweed)
                x: 0,
                y: window.GAME_HEIGHT - 550,
                width: SEAWEED_SIZE,
                height: 550,
                color: "SeaGreen"
            },
            { // right barrier (seaweed)
                x: window.GAME_WIDTH - SEAWEED_SIZE,
                y: 0,
                width: SEAWEED_SIZE,
                height: window.GAME_HEIGHT,
                color: "SlateGrey"
            },
            { // rock block (left from spawn point)
                x: window.GAME_WIDTH - 400,
                y: window.GAME_HEIGHT - 680,
                width: SEAWEED_SIZE * 2,
                height: 300,
                color: "SlateGrey"
            },
            { // seaweed block (top of puddle B)
                x: window.GAME_WIDTH - 340,
                y: window.GAME_HEIGHT - 230,
                width: 300,
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { // seaweed block (top of puddle B)
                x: window.GAME_WIDTH - 340,
                y: window.GAME_HEIGHT - 230,
                width: SEAWEED_SIZE,
                height: 100,
                color: "SeaGreen"
            },
            { // rock block (top main block to exit)
                x: window.GAME_WIDTH - 1150,
                y: window.GAME_HEIGHT - 680,
                width: SEAWEED_SIZE,
                height: 400,
                color: "SlateGrey"
            },
            { // rock block (destoryable block to exit) 
                x: window.GAME_WIDTH - 1150,
                y: window.GAME_HEIGHT - 275,
                width: SEAWEED_SIZE,
                height: 50,
                color: "SlateGrey"
            },
            { // rock block (bottom main block to exit) 
                x: window.GAME_WIDTH - 1150,
                y: window.GAME_HEIGHT - 220,
                width: SEAWEED_SIZE,
                height: 180,
                color: "SlateGrey"
            },
            { // seaweed block (to the right of rocket A)
                x: window.GAME_WIDTH - 850,
                y: window.GAME_HEIGHT - 220,
                width: SEAWEED_SIZE,
                height: 180,
                color: "SeaGreen"
            },
            { // deep water block (middle of main area)
                x: window.GAME_WIDTH - 1110,
                y: window.GAME_HEIGHT - 420,
                width: 710,
                height: 100,
                color: "DarkBlue"
            },
            { // rock block(bottom of rocket A)
                x: window.GAME_WIDTH - 1110,
                y: window.GAME_HEIGHT - 550,
                width: 300,
                height: SEAWEED_SIZE,
                color: "SlateGrey"
            },
            { // rock block (right of rocket A)
                x: window.GAME_WIDTH - 810,
                y: window.GAME_HEIGHT - 680,
                width: SEAWEED_SIZE,
                height: 170,
                color: "SlateGrey"
            },
        ]
    ];
    return barriers;
}

function createJumpPuddle3(canvas) {
    // Enter here
    const jumpPuddles = [
        [], //screen 0 (none)
        [ // screen 1
            { // puddle C2 (end of level portal)
                x: window.GAME_WIDTH - 1350,
                y: window.GAME_HEIGHT - 650,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "C2", //connecting puddles together
                partnerId: "C1"
            },
            { // puddle C1 (from B -> C section)
                x: window.GAME_WIDTH - 1150,
                y: window.GAME_HEIGHT - 180,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "C1", //connecting puddles together
                partnerId: "C2"
            },
            { // puddle B2 (start of B -> C section)
                x: window.GAME_WIDTH - 150,
                y: window.GAME_HEIGHT - 180,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "B2", //connecting puddles together
                partnerId: "B1"
            },
            { // puddle B1 (end of A -> B section)
                x: window.GAME_WIDTH - 1175,
                y: window.GAME_HEIGHT - 550,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "B1", //connecting puddles together
                partnerId: "B2"
            },
            { // puddle A2 (start of A -> B section)
                x: window.GAME_WIDTH - 1175,
                y: window.GAME_HEIGHT - 675,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "A2", //connecting puddles together
                partnerId: "A1"
            },
            { // puddle A1 (deep water A puddle section)
                x: window.GAME_WIDTH - 575,
                y: window.GAME_HEIGHT - 625,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "A1", //connecting puddles together
                partnerId: "A2"
            },

        ],
        [ //screen 2
            { // puddle A1 ( bottom right)
                x: window.GAME_WIDTH - 175,
                y: window.GAME_HEIGHT - 175,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "A1", //connecting puddles together
                partnerId: "A2"
            },
            { // puddle A2 (middle)
                x: window.GAME_WIDTH - 1075,
                y: window.GAME_HEIGHT - 490,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "A2", //connecting puddles together
                partnerId: "A1"
            },
            { // puddle B1 (above evil enemies)
                x: window.GAME_WIDTH - 600,
                y: window.GAME_HEIGHT - 675,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "B1", //connecting puddles together
                partnerId: "B2"
            },
            { // puddle B2 (next to rocket B)
                x: window.GAME_WIDTH - 1000,
                y: window.GAME_HEIGHT - 675,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "B2", //connecting puddles together
                partnerId: "B1"
            },
        ]

    ];
    return jumpPuddles;
}

function createWaterCurrents3(canvas) {
    const waterCurrents = [
        [ //screen 0
            {//current 1 (furthest right)
                x: window.GAME_WIDTH - 475,
                y: window.GAME_HEIGHT - 680,
                width: 175,
                height: 680,
                color: "LightBlue",
                CURRENT_TYPE: "strong",
            },
            { //current 2 (middle)
                x: window.GAME_WIDTH - 725,
                y: window.GAME_HEIGHT - 680,
                width: 175,
                height: 680,
                color: "LightBlue",
                CURRENT_TYPE: "strong",
            }
        ],
        [
            { // current 1 (bottom middle)
                x: window.GAME_WIDTH - 1200,
                y: window.GAME_HEIGHT - 250,
                width: 1200 - SEAWEED_SIZE,
                height: 200,
                color: "LightBlue",
                CURRENT_TYPE: "strong",
            }
        ],
        [] //none
    ];
    return waterCurrents;
}

function createInteractables3(canvas) {
    const interactableItems = [
        [ //screen 0
            { //bubble
                x: 150,
                y: 75,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "aqua",
                type: bubble,
                activated: false
            }
        ],
        [ //screen 1
            { //bubble
                x: window.GAME_WIDTH - 1100,
                y: window.GAME_HEIGHT - 400,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "aqua",
                type: bubble,
                activated: false
            },
            { // push block (end of level push block)
                x: window.GAME_WIDTH - 1350,
                y: window.GAME_HEIGHT - 480,
                width: PUSH_ROCK_SIZE,
                height: PUSH_ROCK_SIZE,
                color: "Silver",
                type: pushBlock,
                activated: false
            },
            { // push block (for push block in A -> B section)
                x: window.GAME_WIDTH - 800,
                y: window.GAME_HEIGHT - 600,
                width: PUSH_ROCK_SIZE,
                height: PUSH_ROCK_SIZE,
                color: "Silver",
                type: pushBlock,
                activated: false
            },
        ],
        [//screen 2
            { // rocket A
                x: window.GAME_WIDTH - 1000,
                y: window.GAME_HEIGHT - 125,
                width: rectSize,
                height: rectSize,
                color: "red",
                type: signalFlare,
                activated: false
            },
            { // rocket B
                x: window.GAME_WIDTH - 950,
                y: window.GAME_HEIGHT - 615,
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

function createEnemies3(canvas) {
    const enemies = [
        [ //screen 0
            { //Enemy numubers based on how the player first interacts with them
                // (ex first enemy in level the player reaches is #1)
                //enemy 1
                x: window.GAME_WIDTH - 220,
                y: window.GAME_HEIGHT - 225,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 2
                x: window.GAME_WIDTH - 100,
                y: window.GAME_HEIGHT - 300,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 3
                x: window.GAME_WIDTH - 100,
                y: window.GAME_HEIGHT - 350,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 4
                x: window.GAME_WIDTH - 100,
                y: window.GAME_HEIGHT - 400,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 5
                x: window.GAME_WIDTH - 220,
                y: window.GAME_HEIGHT - 500,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 6
                x: window.GAME_WIDTH - 220,
                y: window.GAME_HEIGHT - 550,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 7
                x: window.GAME_WIDTH - 400,
                y: window.GAME_HEIGHT - 100,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 8
                x: window.GAME_WIDTH - 720,
                y: window.GAME_HEIGHT - 250,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 9
                x: window.GAME_WIDTH - 620,
                y: window.GAME_HEIGHT - 450,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 10
                x: window.GAME_WIDTH - 650,
                y: window.GAME_HEIGHT - 675,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 11
                x: window.GAME_WIDTH - 1150,
                y: window.GAME_HEIGHT - 425,
                width: 50,
                height: 50,
                color: "purple"
            },
        ],
        [
            { //enemy 1
                x: window.GAME_WIDTH - 1200,
                y:window.GAME_HEIGHT - 605,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 2
                x: window.GAME_WIDTH - 1125,
                y:window.GAME_HEIGHT - 605,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 3
                x: window.GAME_WIDTH - 1050,
                y:window.GAME_HEIGHT - 605,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 4
                x: window.GAME_WIDTH - 975,
                y:window.GAME_HEIGHT - 605,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 5
                x: window.GAME_WIDTH - 900,
                y:window.GAME_HEIGHT - 605,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 6
                x: window.GAME_WIDTH - 400,
                y:window.GAME_HEIGHT - 100,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 7
                x: window.GAME_WIDTH - 400,
                y:window.GAME_HEIGHT - 150,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 8
                x: window.GAME_WIDTH - 700,
                y: window.GAME_HEIGHT - 250,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 9
                x: window.GAME_WIDTH - 1000,
                y: window.GAME_HEIGHT - 250,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 10
                x: window.GAME_WIDTH - 1000,
                y: window.GAME_HEIGHT - 100,
                width: 50,
                height: 50,
                color: "purple"
            },
        ],
        [ //screen 2
            { // enemy 1 (next to rocket A)
                x: window.GAME_WIDTH - 600,
                y: window.GAME_HEIGHT - 300,
                width: 50,
                height: 50,
                color: "purple"
            },
            { //enemy 2 (middle of main area)
                x: window.GAME_WIDTH - 200,
                y: window.GAME_HEIGHT - 100,
                width: 50,
                height: 50,
                color: "purple"
            },
            { // enemy 3 (bottom left of main area)
                x: window.GAME_WIDTH - 750,
                y: window.GAME_HEIGHT - 200,
                width: 50,
                height: 50,
                color: "purple"
            },
            { // enemy 4 (furthest left of enemy row)
                x: window.GAME_WIDTH - 750,
                y: window.GAME_HEIGHT - 550,
                width: 50,
                height: 50,
                color: "purple"
            },
            { // enemy 5 (second furthest left of enemy row)
                x: window.GAME_WIDTH - 680,
                y: window.GAME_HEIGHT - 550,
                width: 50,
                height: 50,
                color: "purple"
            },
            { // enemy 6 (middle of enemy row, meant to be killed by rocket A)
                x: window.GAME_WIDTH - 610,
                y: window.GAME_HEIGHT - 550,
                width: 50,
                height: 50,
                color: "purple"
            },
            { // enemy 7 (second right of enemy row)
                x: window.GAME_WIDTH - 540,
                y: window.GAME_HEIGHT - 550,
                width: 50,
                height: 50,
                color: "purple"
            },
            { // enemy 7 (furthest right of enemy row)
                x: window.GAME_WIDTH - 470,
                y: window.GAME_HEIGHT - 550,
                width: 50,
                height: 50,
                color: "purple"
            },
            { // enemy 8 (in exit area)
                x: window.GAME_WIDTH - 1300,
                y: window.GAME_HEIGHT - 450,
                width: 50,
                height: 50,
                color: "purple"
            },
            {
                x: window.GAME_WIDTH - 1350,
                y: window.GAME_HEIGHT - 275,
                width: 50,
                height: 50,
                color: "purple"
            }
        ]
    ];
    return enemies;
}

function populateSaves3(canvas){
    const lvl3Saves = [
        {
            screen: 0,
            x: window.GAME_WIDTH - 175,
            y: window.GAME_HEIGHT - 125,
        },
        {
            screen: 1,
            x: window.GAME_WIDTH - 175,
            y: window.GAME_HEIGHT - 450,
        },
        {
            screen: 2,
            x: window.GAME_WIDTH - 175,
            y: window.GAME_HEIGHT - 600,
        },
    ]
    return lvl3Saves;
}

const level3spawn = [
    {
        screen: 0,
        x: window.GAME_WIDTH - 175,
        y: window.GAME_HEIGHT - 125,
    },
    {
        screen: 1,
        x: window.GAME_WIDTH - 175,
        y: window.GAME_HEIGHT - 450,
    },
    {
        screen: 2,
        x: window.GAME_WIDTH - 175,
        y: window.GAME_HEIGHT - 600,
    }
];