/* Layout for Level 5 items */
function createBarrier5(canvas) {
    const barriers = [
        /*[ //screen 0 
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
                x: canvas.width * 0.2,
                y: 0,
                width: SEAWEED_SIZE,
                height: canvas.height,
                color: "SeaGreen"
            },
            { // middle divider 
                x: canvas.width * 0.32,
                y: 0,
                width: SEAWEED_SIZE,
                height: canvas.height - 500,
                color: "SeaGreen"
            },
            { // Destroyed by first signal Flare
                x: canvas.width * 0.5,
                y: canvas.height * 0.31,
                width: 60,
                height: 400,
                color: "Black"
            },
            { // Destroyed by second signal Flare
                x: canvas.width * 0.6,
                y: 0,
                width: canvas.width * 0.01,
                height: canvas.height * 0.2,
                color: "Black"
            },
            { // rock blocks (furthest right)
                x: canvas.width * 0.5,
                y: canvas.height * 0.01,
                width: canvas.width * 0.01 * 2,
                height: canvas.height * 0.2,
                color: "white"
            },
            { //rock block (2nd from right)
                x: canvas.width * 0.5,
                y: canvas.height * 0.2,
                width: canvas.width * .4,
                height: canvas.width * 0.02,
                color: "white"
            },
            { //rock block (3rd from right)
                x: canvas.width * 0.33,
                y: canvas.height * 0.49,
                width: canvas.width * 0.57,
                height: canvas.height * 0.048,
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
                y: canvas.height * 0.8,
                width: canvas.width,
                height: SEAWEED_SIZE,
                color: "white"
            },
            { // seaweed barrier (bottom left)
                x: SEAWEED_SIZE,
                y: canvas.height * 0.9,
                width: canvas.width,
                height: canvas.heigh * 0.03,
                color: "yellow"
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
                height: canvas.height,
                color: "SeaGreen"
            },
            { //right barrier (seaweed)
                x: canvas.width - SEAWEED_SIZE,
                y: 0,
                width: SEAWEED_SIZE,
                height: canvas.height,
                color: "SeaGreen"
            },
            { //inner-left barrier - RED BOX
                x: canvas.width * 0.03,
                y: canvas.height * 0.1,
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.3,
                color: "RED"
            },
            { //inner-right barrier
                x: (canvas.width * 0.03) + (canvas.height * 0.3),
                y: (canvas.height * 0.1),
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.3,
                color: "black"
            },
            { //inner-top barrier
                x: canvas.width * 0.03,
                y: (canvas.height * 0.1),
                width: canvas.height * 0.3,
                height: SEAWEED_SIZE/2,
                color: "black"
            },
            { //inner-bottom barrier
                x: (canvas.width * 0.03),
                y: (canvas.height * 0.1) + (canvas.height * 0.3) - (SEAWEED_SIZE/2),
                width: canvas.height * 0.3,
                height: SEAWEED_SIZE/2,
                color: "black"
            },
            { //inner-left barrier - BLUE BOX
                x: canvas.width * 0.8,
                y: canvas.height * 0.6,
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.3,
                color: "BLUE"
            },
            { //inner-right barrier
                x: (canvas.width * 0.8) + (canvas.height * 0.3),
                y: (canvas.height * 0.6),
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.3,
                color: "black"
            },
            { //inner-top barrier
                x: canvas.width * 0.8,
                y: (canvas.height * 0.6),
                width: canvas.height * 0.3,
                height: SEAWEED_SIZE/2,
                color: "black"
            },
            { //inner-bottom barrier
                x: (canvas.width * 0.8),
                y: (canvas.height * 0.6) + (canvas.height * 0.3) - (SEAWEED_SIZE/2),
                width: canvas.height * 0.3,
                height: SEAWEED_SIZE/2,
                color: "black"
            },
            { //inner-left barrier - GREEN BOX
                x: canvas.width * 0.5,
                y: canvas.height * 0.17 ,
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.3,
                color: "green"
            },
            { //inner-right barrier
                x: (canvas.width * 0.5) + (canvas.height * 0.3),
                y: (canvas.height * 0.17),
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.3,
                color: "black"
            },
            { //inner-top barrier
                x: canvas.width * 0.5,
                y: (canvas.height * 0.17),
                width: canvas.height * 0.3,
                height: SEAWEED_SIZE/2,
                color: "black"
            },
            { //inner-bottom barrier
                x: (canvas.width * 0.5),
                y: (canvas.height * 0.17) + (canvas.height * 0.3) - (SEAWEED_SIZE/2),
                width: canvas.height * 0.3,
                height: SEAWEED_SIZE/2,
                color: "black"
            },
            { //inner-left barrier - PURPLE BOX
                x: canvas.width * 0.6,
                y: canvas.height * 0.47,
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.3,
                color: "purple"
            },
            { //inner-right barrier
                x: (canvas.width * 0.6) + (canvas.height * 0.3),
                y: (canvas.height * 0.47),
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.3,
                color: "black"
            },
            { //inner-top barrier
                x: canvas.width * 0.6,
                y: (canvas.height * 0.47),
                width: canvas.height * 0.3,
                height: SEAWEED_SIZE/2,
                color: "black"
            },
            { //inner-bottom barrier
                x: (canvas.width * 0.6),
                y: (canvas.height * 0.47) + (canvas.height * 0.3) - (SEAWEED_SIZE/2),
                width: canvas.height * 0.3,
                height: SEAWEED_SIZE/2,
                color: "black"
            },
            { //inner-left barrier - yellow BOX
                x: canvas.width * 0.75,
                y: canvas.height * 0.1,
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.3,
                color: "yellow"
            },
            { //inner-right barrier
                x: (canvas.width * 0.75) + (canvas.height * 0.3),
                y: (canvas.height * 0.1),
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.3,
                color: "black"
            },
            { //inner-top barrier
                x: canvas.width * 0.75,
                y: (canvas.height * 0.1),
                width: canvas.height * 0.3,
                height: SEAWEED_SIZE/2,
                color: "black"
            },
            { //inner-bottom barrier
                x: (canvas.width * 0.75),
                y: (canvas.height * 0.1) + (canvas.height * 0.3) - (SEAWEED_SIZE/2),
                width: canvas.height * 0.3,
                height: SEAWEED_SIZE/2,
                color: "black"
            },
            { //inner-left barrier - orange BOX - THIS EXACT WALL DESTROYED BY SCREEN 1 FLARE
                x: canvas.width * 0.03,
                y: canvas.height * 0.63,
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.3,
                color: "orange"
            },
            { //inner-right barrier
                x: (canvas.width * 0.0) + (canvas.height * 0.3),
                y: (canvas.height * 0.63),
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.3,
                color: "black"
            },
            { //inner-top barrier
                x: canvas.width * 0.0,
                y: (canvas.height * 0.63),
                width: canvas.height * 0.3,
                height: SEAWEED_SIZE/2,
                color: "black"
            },
            { //inner-bottom barrier
                x: (canvas.width * 0.0),
                y: (canvas.height * 0.63) + (canvas.height * 0.3) - (SEAWEED_SIZE/2),
                width: canvas.height * 0.3,
                height: SEAWEED_SIZE/2,
                color: "black"
            },
            { //inner-left barrier - black BOX
                x: canvas.width * 0.4,
                y: canvas.height * 0.63,
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.3,
                color: "black"
            },
            { //inner-right barrier
                x: (canvas.width * 0.4) + (canvas.height * 0.3),
                y: (canvas.height * 0.63),
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.3,
                color: "black"
            },
            { //inner-top barrier
                x: canvas.width * 0.4,
                y: (canvas.height * 0.63),
                width: canvas.height * 0.3,
                height: SEAWEED_SIZE/2,
                color: "black"
            },
            { //inner-bottom barrier
                x: (canvas.width * 0.4),
                y: (canvas.height * 0.63) + (canvas.height * 0.3) - (SEAWEED_SIZE/2),
                width: canvas.height * 0.3,
                height: SEAWEED_SIZE/2,
                color: "black"
            },
            { //inner-left barrier - white BOX
                x: canvas.width * 0.23,
                y: canvas.height * 0.33,
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.3,
                color: "white"
            },
            { //inner-right barrier
                x: (canvas.width * 0.23) + (canvas.height * 0.3),
                y: (canvas.height * 0.33),
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.3,
                color: "black"
            },
            { //inner-top barrier
                x: canvas.width * 0.23,
                y: (canvas.height * 0.33),
                width: canvas.height * 0.3,
                height: SEAWEED_SIZE/2,
                color: "black"
            },
            { //inner-bottom barrier
                x: (canvas.width * 0.23),
                y: (canvas.height * 0.33) + (canvas.height * 0.3) - (SEAWEED_SIZE/2),
                width: canvas.height * 0.3,
                height: SEAWEED_SIZE/2,
                color: "black"
            },
            { //inner-left barrier - cyan BOX
                x: canvas.width * 0.32,
                y: canvas.height * 0,
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.3,
                color: "cyan"
            },
            { //inner-right barrier
                x: (canvas.width * 0.32) + (canvas.height * 0.3),
                y: (canvas.height * 0),
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.3,
                color: "black"
            },
            { //inner-top barrier
                x: canvas.width * 0.32,
                y: (canvas.height * 0),
                width: canvas.height * 0.3,
                height: SEAWEED_SIZE/2,
                color: "black"
            },
            { //inner-bottom barrier
                x: (canvas.width * 0.32),
                y: (canvas.height * 0) + (canvas.height * 0.3) - (SEAWEED_SIZE/2),
                width: canvas.height * 0.3,
                height: SEAWEED_SIZE/2,
                color: "black"
            }

        ],*/
        [ //screen 2
            { // top barrier (seaweed)
                x: 0,
                y: 0,
                width: canvas.width,
                height: SEAWEED_SIZE/2,
                color: "SeaGreen"
            },
            { // bottom barrier (deep water)
                x: 0,
                y: canvas.height - SEAWEED_SIZE,
                width: canvas.width,
                height: SEAWEED_SIZE/2,
                color: "DarkBlue"
            },
            { // left barrier (seaweed)
                x: 0,
                y: 0,
                width: SEAWEED_SIZE/2,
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
                x: 0,
                y: canvas.height,
                width: canvas.width,
                height: SEAWEED_SIZE,
                color: "SlateGrey"
            },
            { //IN-LEVEL ELEMENTS
                x: canvas.width * 0.9,
                y: canvas.height * 0.1,
                width: canvas.width * 0.01,
                height: canvas.height * 0.6,
                color: "SlateGrey"
            },
            { 
                x: canvas.width * 0.8,
                y: canvas.height * 0.29,
                width: canvas.width * 0.01,
                height: canvas.height * 0.6,
                color: "slategrey"
            },
            { // seaweed block (top of puddle B)
                x: canvas.height * 0.2,
                y: canvas.height * 0.85,
                width: canvas.width * 0.8,
                height: SEAWEED_SIZE,
                color: "slateGrey"
            },
            { // rock block (top main block to exit)
                x: canvas.width * 0.1,
                y: canvas.height * 0.1,
                width: SEAWEED_SIZE,
                height: canvas.height * 0.79,
                color: "slateGrey"
            },
            { // rock block (destoryable block to exit) 
                x: canvas.width * 0.1,
                y: canvas.height * 0.1,
                width: canvas.width * 0.8,
                height: SEAWEED_SIZE/2,
                color: "slateGrey"
            },
            { // rock block (bottom main block to exit) 
                x: canvas.width * 0.73,
                y: canvas.height * 0.29,
                width: canvas.width * 0.075,
                height: SEAWEED_SIZE/2,
                color: "slateGrey"
            },
            {
                x: canvas.width * 0.73,
                y: canvas.height * 0.21,
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.1,
                color: "slategrey"
            },
            { // seaweed block (to the right of rocket A)
                x: canvas.width * 0.22,
                y: canvas.height * 0.21,
                width: canvas.width * 0.52,
                height: SEAWEED_SIZE/2,
                color: "slategrey"
            },
            { // deep water block (middle of main area)
                x: canvas.width * 0.22,
                y: canvas.height * 0.21,
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.5,
                color: "slategrey"
            },
            { // rock block(bottom of rocket A)
                x: canvas.width * 0.22,
                y: canvas.height * 0.70,
                width: canvas.width * 0.5,
                height: SEAWEED_SIZE/2,
                color: "slategrey"
            },
            { // rock block (right of rocket A)
                x: canvas.width * 0.71,
                y: canvas.height * 0.4,
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.31,
                color: "slategrey"
            },
            { // rock block (right of rocket A)
                x: canvas.width * 0.3,
                y: canvas.height * 0.38,
                width: canvas.width * 0.42,
                height: SEAWEED_SIZE/2,
                color: "slategrey"
            },
            { // rock block (right of rocket A)
                x: canvas.width * 0.3,
                y: canvas.height * 0.4,
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.2,
                color: "slategrey"
            },
            { // rock block (right of rocket A)
                x: canvas.width * 0.3,
                y: canvas.height * 0.6,
                width: canvas.width * 0.3,
                height: SEAWEED_SIZE/2,
                color: "slategrey"
            },
            { // Destroyied by first CPU flare
                x: canvas.width * 0.6,
                y: canvas.height * 0.4,
                width: SEAWEED_SIZE/2,
                height: canvas.height * 0.2,
                color: "red"
            },
        ]
    ];
    return barriers;
}

function createJumpPuddle5(canvas) {
    // Enter here
    const jumpPuddles = [
        /*[ //Screen 0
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
        ],
        [
            {
                x: canvas.width * 0.53,
                y: canvas.height * 0.69,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "Green",
                id: "B1", //Black 1
                partnerId: "G1" //Green 1
            },
            {
                x: canvas.width * 0.53,
                y: canvas.height * 0.4,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "Black",
                id: "G1", //Green 1
                partnerId: "B1" //Black 1
            },
            {
                x: canvas.width * 0.83,
                y: canvas.height * 0.8,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "Purple",
                id: "S1", //Skyblue 1
                partnerId: "P1" //Purple 1
            },
            {
                x: canvas.width * 0.63,
                y: canvas.height * 0.69,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "Blue",
                id: "P1", //Purple 1
                partnerId: "S1" //SkyBlue 1
            },
            {
                x: canvas.width * 0.87,
                y: canvas.height * 0.63,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "yellow",
                id: "S2", //Skyblue 2
                partnerId: "Y1" //Yellow 1
            },
            {
                x: canvas.width * 0.8,
                y: canvas.height * 0.3,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "Blue",
                id: "Y1", //Yellow 1
                partnerId: "S2" //Skyblue 2
            },
            {
                x: canvas.width * 0.13,
                y: canvas.height * 0.3,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "cyan",
                id: "R1", //Red 1
                partnerId: "C1" //Cyan 1
            },
            {
                x: canvas.width * 0.4,
                y: canvas.height * 0.04,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "red",
                id: "C1", //Cyan 1
                partnerId: "R1" //Red 1
            },
            {
                x: canvas.width * 0.35,
                y: canvas.height * 0.18,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "purple",
                id: "C2", //Cyan 2
                partnerId: "P2" //Purple 2
            },
            {
                x: canvas.width * 0.7,
                y: canvas.height * 0.7,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "cyan",
                id: "P2", //Purple 2
                partnerId: "C2" //Cyan 2
            },
            {
                x: canvas.width * 0.59,
                y: canvas.height * 0.19,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "Yellow",
                id: "G3", //Green 3
                partnerId: "Y2" //Yellow 2
            },
            {
                x: canvas.width * 0.77,
                y: canvas.height * 0.12,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "Green",
                id: "Y2", //Yellow 2
                partnerId: "G3" //Green 3
            },
            {
                x: canvas.width * 0.3,
                y: canvas.height * 0.5,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "Green",
                id: "W2", //White 1
                partnerId: "G2" //Green 2
            },
            {
                x: canvas.width * 0.6,
                y: canvas.height * 0.4,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "White",
                id: "G2", //Green 2
                partnerId: "W2" //White 2
            },
            {
                x: canvas.width * 0.87,
                y: canvas.height * 0.2,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "Orange",
                id: "Y4", //Yellow 4
                partnerId: "O1" //Orange 1
            },
            {
                x: canvas.width * 0.13,
                y: canvas.height * 0.82,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "Yellow",
                id: "O1", //Orange 1
                partnerId: "Y4" //Yellow 4
            }
        ],// Screen 1*/
        [
            {
                x: canvas.width * 0.6,
                y: canvas.height * 0.23,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "Cyan",
                id: "A1", 
                partnerId: "A2"
            },
            {
                x: canvas.width * 0.53,
                y: canvas.height * 0.63,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "Cyan",
                id: "A2", 
                partnerId: "A1"
            },
            {
                x: canvas.width * 0.35,
                y: canvas.height * 0.63,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "Purple",
                id: "B2", 
                partnerId: "B1"
            },
            {
                x: canvas.width * 0.67,
                y: canvas.height * 0.45,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "Purple",
                id: "B1", 
                partnerId: "B2"
            },
        ] // Screen 2

    ];
    return jumpPuddles;
}

function createWaterCurrents5(canvas) {
    const waterCurrents = [
        /*[ //screen 0
            {//current 1 - top
                x: canvas.width * 0.5,
                y: canvas.height * 0.23,
                width: canvas.width * .5,
                height: canvas.height * 0.1,
                color: "LightBlue",
                CURRENT_TYPE: "strong",
            },
            { //current 2 - middle
                x: canvas.width * 0.33,
                y: canvas.height * 0.34,
                width: canvas.width * .65,
                height: canvas.height * 0.15,
                color: "LightBlue",
                CURRENT_TYPE: "strong",
            },
            { //Intermediary
                x: canvas.width * 0.9,
                y: canvas.height * 0.4,
                width: canvas.width * 0.25,
                height: canvas.height * 0.33,
                color: "LightBlue",
                CURRENT_TYPE: "strong",
            },
            { //current 3 - bottom
                x: canvas.width * 0.4,
                y: canvas.height * 0.54,
                width: canvas.width * 0.7,
                height: canvas.height * 0.259,
                color: "LightBlue",
                CURRENT_TYPE: "strong",
            }
        ],
        [ //Screen 1
        ],*/
        [] //none
    ];
    return waterCurrents;
}

function createInteractables5(canvas) {
    const interactableItems = [
       /* [ //screen 0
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
            {
                x: canvas.width * 0.045,
                y: canvas.height * 0.3,
                width: rectSize,
                height: rectSize,
                color: "red",
                type: signalFlare,
                activated: false
            }
        ],*/
        [//screen 2
            { // Push block 1
                x: canvas.width * 0.85,
                y: canvas.height * 0.6,
                width: rectSize,
                height: rectSize,
                color: "black",
                type: pushBlock,
                activated: false
            },
            { // Push Block 2
                x: canvas.width * 0.13,
                y: canvas.height * 0.17,
                width: rectSize,
                height: rectSize,
                color: "black",
                type: pushBlock,
                activated: false
            },
            { // rocket A - Clears path to game end for CPU
                x: canvas.width * 0.5,
                y: canvas.height * 0.45,
                width: rectSize,
                height: rectSize,
                color: "red",
                type: signalFlare,
                activated: false
            },
            { // rocket B - Clears progression mid-level
                x: canvas.width * 0.44,
                y: canvas.height * 0.63,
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
       /* [ //screen 0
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
                x: window.innerWidth * 0.35,
                y: window.innerHeight * 0.44,
                width: ENEMY_SIZE+90,
                height: ENEMY_SIZE+90,
                color: "purple"
            },
            { //enemy 7
                x: window.innerWidth * 0.34,
                y: window.innerHeight * 0.42,
                width: ENEMY_SIZE,
                height: ENEMY_SIZE,
                color: "purple"
            },
            { //enemy 8 - Second Current
                x: window.innerWidth * 0.55,
                y: window.innerHeight * 0.35,
                width: ENEMY_SIZE+20,
                height: ENEMY_SIZE+20,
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
                y: window.innerHeight * 0.38,
                width: ENEMY_SIZE+40,
                height: ENEMY_SIZE+40,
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
                y: window.innerHeight * 0.57,
                width: ENEMY_SIZE+50,
                height: ENEMY_SIZE+50,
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
                y: window.innerHeight * 0.73,
                width: ENEMY_SIZE+100,
                height: ENEMY_SIZE+100,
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
        [],*/
        [ //screen 2
            { 
                x: canvas.width * 0.4,
                y: canvas.height * 0.62,
                width: ENEMY_SIZE+40,
                height: ENEMY_SIZE+40,
                color: "purple"
            },
            { 
                x: canvas.width * 0.56,
                y: canvas.height * 0.62,
                width: ENEMY_SIZE+40,
                height: ENEMY_SIZE+40,
                color: "purple"
            },
            { 
                x: canvas.width * 0.2,
                y: canvas.height * 0.7,
                width: ENEMY_SIZE+40,
                height: ENEMY_SIZE+40,
                color: "purple"
            },
            { 
                x: canvas.width * 0.4,
                y: canvas.height * 0.77,
                width: ENEMY_SIZE+40,
                height: ENEMY_SIZE+40,
                color: "purple"
            },
            { 
                x: canvas.width * 0.55,
                y: canvas.height * 0.7,
                width: ENEMY_SIZE+40,
                height: ENEMY_SIZE+40,
                color: "purple"
            },
            { 
                x: canvas.width * 0.67,
                y: canvas.height * 0.7,
                width: ENEMY_SIZE+40,
                height: ENEMY_SIZE+40,
                color: "purple"
            },
        ]
    ];
    return enemies;
}

function populateSaves5(canvas){
    const lvlSaves = [
        /*{
            screen: 0,
            x: canvas.innerWidth * 0.9,
            y: canvas.innerHeight * 0.2
        },
        {
            screen: 1,
            x: canvas.innerWidth * 0.9,
            y: canvas.innerHeight * 0.9
        },*/
        {
            screen: 2,
            x: canvas.innerWidth * 0.85,
            y: canvas.innerHeight * 0.75
        },
    ]
    return lvlSaves;
}
