


/* Layout for Level 4 items */
function createBarrier4(canvas) {
    const barriers = [
        [ //screen 0 
           { //bottom barrier (deep water)
                x: 0,
                y: canvas.height - 40,
                width: 1310,
                height: 40,
                color: "DarkBlue"
            },
            { //top barrier (seaweed)
                x: 0,
                y: 0,
                width: canvas.width,
                height: 30,
                color: "DarkBlue"
            },
            { //right barrier (seaweed)
                x: canvas.width - SEAWEED_SIZE - 10 ,
                y: 0,
                width: SEAWEED_SIZE - 10,
                height: canvas.height,
                color: "SeaGreen"
            },
            { // left barrier (seaweed)
                x: 0,
                y: 0,
                width: SEAWEED_SIZE -10,
                height: canvas.height -150,
                color: "SeaGreen"
            },
        ],
        [ //screen 1
            { //bottom barrier (deep water)
                x: 0,
                y: canvas.height - 40,
                width: 1310,
                height: 40,
                color: "DarkBlue"
            },
            { //top barrier (seaweed)
                x: 0,
                y: 0,
                width: canvas.width,
                height: 30,
                color: "DarkBlue"
            },
            { //right barrier (seaweed)
                x: canvas.width - SEAWEED_SIZE - 10 ,
                y: 0,
                width: SEAWEED_SIZE - 10,
                height: canvas.height,
                color: "SeaGreen"
            },
            { // left barrier (seaweed)
                x: 0,
                y: 0,
                width: SEAWEED_SIZE -10,
                height: canvas.height -150,
                color: "SeaGreen"
            },
              { //HORIZONTAL BAR FOR EXIT
                x: 31,
                y: 500,
                width: 450,
                height: 30,
                color: "SeaGreen"
            }, { 
                x: 480,
                y: 500,
                width: 30,
                height: 200,
                color: "SeaGreen"
            },
             { 
                x: 480,
                y: 500,
                width: 30,
                height: 200,
                color: "SeaGreen"
            },
           
           
           
        ],
        [//screen 2
  { //bottom barrier (deep water)
                x: 0,
                y: canvas.height - 40,
                width: 1310,
                height: 40,
                color: "DarkBlue"
            },
            { //top barrier (seaweed)
                x: 0,
                y: 0,
                width: canvas.width,
                height: 30,
                color: "DarkBlue"
            },
            { //right barrier (seaweed)
                x: canvas.width - SEAWEED_SIZE - 10 ,
                y: 0,
                width: SEAWEED_SIZE - 10,
                height: canvas.height,
                color: "SeaGreen"
            },
            { // left barrier (seaweed)
                x: 0,
                y: 0,
                width: SEAWEED_SIZE -10,
                height: canvas.height -150,
                color: "SeaGreen"
            },
              { //Bottom bar
                x: 31,
                y: 500,
                width: 1480,
                height: 30,
                color: "SeaGreen"
            },
             { //Middle bar
                x: 31,
                y: 350,
                width: 1480,
                height: 30,
                color: "SeaGreen"
            },
             { //Top bar
                x: 31,
                y: 200,
                width: 1480,
                height: 30,
                color: "SeaGreen"
            },
            
            
        ]
    ];
    return barriers;
}

function createJumpPuddle4(canvas) {
    // Enter here
    const jumpPuddles = [
        [], //screen 0 (none)
        [ // screen 1
            { // puddle C2 (end of level portal)
                x: canvas.width - 1350,
                y: canvas.height - 650,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "red",
                id: "C2", //connecting puddles together
                partnerId: "C1"
            },
            { // puddle C1 (from B -> C section)
                x: canvas.width - 1150,
                y: canvas.height - 180,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "red",
                id: "C1", //connecting puddles together
                partnerId: "C2"
            },
            { // puddle B2 (start of B -> C section)
                x: canvas.width - 150,
                y: canvas.height - 180,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "B2", //connecting puddles together
                partnerId: "B1"
            },
            { // puddle B1 (end of A -> B section)
                x: canvas.width - 1175,
                y: canvas.height - 550,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "B1", //connecting puddles together
                partnerId: "B2"
            },
            { // puddle A2 (start of A -> B section)
                x: canvas.width - 1175,
                y: canvas.height - 675,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "A2", //connecting puddles together
                partnerId: "A1"
            },
            { // puddle A1 (deep water A puddle section)
                x: canvas.width - 575,
                y: canvas.height - 625,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "A1", //connecting puddles together
                partnerId: "A2"
            },
             { // puddle A2 (start of A -> B section)
                x: canvas.width - 1175,
                y: canvas.height - 675,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "A2", //connecting puddles together
                partnerId: "A1"
            },
            { // puddle A1 (deep water A puddle section)
                x: canvas.width - 231,
                y: canvas.height - 432,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "D1", //connecting puddles together
                partnerId: "D2"
            },
             { // puddle A1 (deep water A puddle section)
                x: canvas.width - 923,
                y: canvas.height - 555,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "D2", //connecting puddles together
                partnerId: "D1"
            },
              { 
                x: 700,
                y: 410,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "E1", //connecting puddles together
                partnerId: "E2"
            },
             { 
                x: 350,
                y: 335,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "E2", //connecting puddles together
                partnerId: "E1"
            },
            { 
                x: 824,
                y: 320,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "F1", //connecting puddles together
                partnerId: "F2"
            },
             { 
                x: 210,
                y: 170,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "F2", //connecting puddles together
                partnerId: "F1"
            },
             { 
                x: 330,
                y: 400,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "G1", //connecting puddles together
                partnerId: "G2"
            },
             { 
                x: 950,
                y: 160,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "orange",
                id: "G2", //connecting puddles together
                partnerId: "G1"
            },
              { 
                x: 722,
                y: 220,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "gray",
                id: "H1", //connecting puddles together
                partnerId: "H2"
            },
             { 
                x: 120,
                y: 100,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "gray",
                id: "H2", //connecting puddles together
                partnerId: "H1"
            },

        ],
        [ //screen 2
            { // puddle A1 (L1)
                x: 1300,
                y: 420,
                width: PUDDLE_SIZE + 20,
                height: PUDDLE_SIZE + 20,
                color: "orange",
                id: "A1", //connecting puddles together
                partnerId: "A2"
            },
             { // puddle L2
                x: 700,
                y: 405,
                width: PUDDLE_SIZE + 20,
                height: PUDDLE_SIZE + 20,
                color: "orange",
                id: "A2", //connecting puddles together
                partnerId: "A1"
            },
           { // puddle W1
                x: 200,
                y: 405,
                width: PUDDLE_SIZE + 20,
                height: PUDDLE_SIZE + 20,
                color: "orange",
                id: "B2", //connecting puddles together
                partnerId: "B1"
            },
             { // puddle W2
                x: 1300,
                y: 550,
                width: PUDDLE_SIZE + 20,
                height: PUDDLE_SIZE + 20,
                color: "orange",
                id: "B1", //connecting puddles together
                partnerId: "B2"
            },
              { // puddle A1
                x: 1300,
                y: 240,
                width: PUDDLE_SIZE + 20,
                height: PUDDLE_SIZE + 20,
                color: "orange",
                id: "C1", //connecting puddles together
                partnerId: "C2"
            },
             { // puddle A2
                x: 200,
                y: 240,
                width: PUDDLE_SIZE + 20,
                height: PUDDLE_SIZE + 20,
                color: "orange",
                id: "C2", //connecting puddles together
                partnerId: "C1"
            },
             { // puddle C1
                x: 700,
                y: 240,
                width: PUDDLE_SIZE + 20,
                height: PUDDLE_SIZE + 20,
                color: "orange",
                id: "D1", //connecting puddles together
                partnerId: "D2"
            },
             { // puddle C2
                x: 200,
                y: 120,
                width: PUDDLE_SIZE + 20,
                height: PUDDLE_SIZE + 20,
                color: "orange",
                id: "D2", //connecting puddles together
                partnerId: "D1"
            },
             { // puddle B1
                x: 700,
                y: 120,
                width: PUDDLE_SIZE + 20,
                height: PUDDLE_SIZE + 20,
                color: "orange",
                id: "E1", //connecting puddles together
                partnerId: "E2"
            },
              { // puddle B2
                x: 1300,
                y: 120,
                width: PUDDLE_SIZE + 20,
                height: PUDDLE_SIZE + 20,
                color: "orange",
                id: "E2", //connecting puddles together
                partnerId: "E1"
            },
        ]

    ];
    return jumpPuddles;
}

function createWaterCurrents4(canvas) {
    const waterCurrents = [
        [ //screen 0
             {//current 1 (furthest right)
                x: canvas.width - 275,
                y: canvas.height - 630,
                width: 175,
                height: canvas.height - 80,
                color: "LightBlue",
                CURRENT_TYPE: "strong",
            },
            {//current 2
                x: canvas.width - 475,
                y: canvas.height - 630,
                width: 175,
                height: canvas.height - 80 ,
                color: "LightBlue",
                CURRENT_TYPE: "strong",
            },
            { //current 3
                x: canvas.width - 675,
                y: canvas.height - 630,
                width: 175,
                height: canvas.height - 80,
                color: "LightBlue",
                CURRENT_TYPE: "strong",
            },
             { //current 4
                x: canvas.width - 875,
                y: canvas.height - 630,
                width: 175,
                height: canvas.height - 80,
                color: "LightBlue",
                CURRENT_TYPE: "strong",
            },
              { //current 5
                x: canvas.width - 1075,
                y: canvas.height - 630,
                width: 175,
                height: canvas.height - 80,
                color: "LightBlue",
                CURRENT_TYPE: "strong",
            },
              { //current 6
                x: canvas.width - 1275,
                y: canvas.height - 630,
                width: 175,
                height: canvas.height - 80,
                color: "LightBlue",
                CURRENT_TYPE: "strong",
            },
              { //current 7
                x: canvas.width - 1475,
                y: canvas.height - 630,
                width: 175,
                height: canvas.height - 80,
                color: "LightBlue",
                CURRENT_TYPE: "strong",
            },
            
             
        ],
        [ //screen 1
    
        ],
        [] //none
    ];
    return waterCurrents;
}

function createInteractables4(canvas) {
    const interactableItems = [
        [ //screen 0
             
        ],
        [ //screen 1
           
        ],
        [//screen 2
           { //bubble
                x: 900,
                y: 420,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "aqua",
                type: bubble,
                activated: false
            }
        ]
    ];
    return interactableItems;
}

function createEnemies4(canvas) {
    const enemies = [
        [ //screen 0
            { //Enemy numubers based on how the player first interacts with them
                // (ex first enemy in level the player reaches is #1)
                //enemy 1
                x: window.innerWidth - 400,
                y: window.innerHeight - 500,
                width: 70,
                height: 70,
                color: "purple"
            },
             { 
                //enemy 2
                x: window.innerWidth - 300,
                y: window.innerHeight - 500,
                width: 70,
                height: 70,
                color: "purple"
            },
             { 
                //enemy 3
                x: window.innerWidth - 1200,
                y: window.innerHeight - 400,
                width: 70,
                height: 70,
                color: "purple"
            },
             { 
                //enemy 4
                x: 128,
                y: 500,
                width: 70,
                height: 70,
                color: "purple"
            },
               { 
                //enemy 5
                x: 512,
                y: 600,
                width: 70,
                height: 70,
                color: "purple"
            },
              { 
                //enemy 6
                x: 712,
                y: 500,
                width: 70,
                height: 70,
                color: "purple"
            },
              { 
                //enemy 7
                x: 912,
                y: 450,
                width: 70,
                height: 70,
                color: "purple"
            },
          
          
          
         
        ],
        [ //screen 2
            
        ]
    ];
    return enemies;
}

function populateSaves4(canvas){
    const lvl4Saves = [
      {
        screen: 0,
        x: (window.innerWidth - 60) / 2,
        y: 40
    },
    {
        screen: 1,
        x: (window.innerWidth - 60) / 2,
        y: 40
    },
    {
        screen: 2,
        x: (window.innerWidth - 60) / 2,
        y: 40
    }
    ]
    return lvl4Saves;
}




const level4spawn = [
    {
       screen: 0,
        x: 250,
        y: 600
    },
    {
        screen: 1,
        x: 250,
        y: 600
    },
    {
        screen: 2,
         x: 1425,
         y: 120,
    }
];
