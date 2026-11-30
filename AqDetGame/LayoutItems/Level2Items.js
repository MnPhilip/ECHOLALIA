/* Layout for Level 2 items */
const W = window.innerWidth;
const H = window.innerHeight;
function createBarrier2(canvas) {
    const barriers = [
        [ //screen 0 
            { //top barrier (sand)
                x: 0,
                y: 0,
                width: window.innerWidth,
                height: SEAWEED_SIZE,
                color: "SandyBrown"
            },
            { //bottom barrier (deep water)
                x: 0,
                y: window.innerHeight - SEAWEED_SIZE,
                width: window.innerWidth - SEAWEED_SIZE,
                height: SEAWEED_SIZE,
                color: "DarkBlue"
            },
            { //right barrier (seaweed)
                x: window.innerWidth - SEAWEED_SIZE,
                y: SEAWEED_SIZE,
                width: SEAWEED_SIZE,
                height: window.innerHeight - SEAWEED_SIZE,
                color: "SeaGreen"
            },
            
            // Deep water areas
            { //big bottom left deep water
                x: 0,
                y:  SEAWEED_SIZE + BUBBLE_SIZE * 3,
                width: BUBBLE_SIZE * 6.1,
                height: window.innerHeight - (SEAWEED_SIZE + BUBBLE_SIZE * 3),
                color: "DarkBlue"
            },
            { //top left deep water
                x: BUBBLE_SIZE * 6.1,
                y:  SEAWEED_SIZE,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "DarkBlue"
            },
            { //top right deep water
                x: BUBBLE_SIZE * 6.1 + BUBBLE_SIZE * 2,
                y:  SEAWEED_SIZE,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "DarkBlue"
            },
            { //second row deep water
                x: BUBBLE_SIZE * 6.1 + BUBBLE_SIZE,
                y: SEAWEED_SIZE + BUBBLE_SIZE,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "DarkBlue"
            },
            { //third row deep water
                x: BUBBLE_SIZE * 6.1,
                y: SEAWEED_SIZE + BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "DarkBlue"
            },
        ],
        [ //screen 1
            { //top barrier (sand)
                x: 0,
                y: 0,
                width: window.innerWidth,
                height: SEAWEED_SIZE,
                color: "SandyBrown"
            },
            { // right seaweed barrier
                x: window.innerWidth - SEAWEED_SIZE,
                y: SEAWEED_SIZE,
                width: SEAWEED_SIZE,
                height: window.innerHeight * 0.7 - SEAWEED_SIZE,
                color: "Seagreen"
            },
            { // upper left deep-water horizontal
                x: 0, 
                y: PUDDLE_SIZE * 2 + SEAWEED_SIZE,
                width: window.innerWidth * 0.45, 
                height: SEAWEED_SIZE,
                color: "DarkBlue"
            },
            { // upper right deep-water horizontal
                x: window.innerWidth * 0.5, 
                y: PUDDLE_SIZE * 2 + SEAWEED_SIZE,
                width: window.innerWidth * 0.5 - SEAWEED_SIZE, 
                height: SEAWEED_SIZE,
                color: "DarkBlue"
            },
            { // middle vertical deep-water section
                x: window.innerWidth * 0.5, 
                y: PUDDLE_SIZE * 2 + SEAWEED_SIZE * 2,
                width: SEAWEED_SIZE, 
                height: window.innerHeight - (PUDDLE_SIZE * 2 + SEAWEED_SIZE * 2),
                color: "DarkBlue"
            },
            { // bottom right deep-water section
                x: window.innerWidth * 0.7, 
                y: window.innerHeight * 0.7,
                width: window.innerWidth * 0.4, 
                height: window.innerHeight * 0.3,
                color: "DarkBlue"
            },
            { // bottom deep water horizontal
                x: window.innerWidth * 0.3, 
                y: window.innerHeight - SEAWEED_SIZE,
                width: window.innerWidth * 0.7 - SEAWEED_SIZE, 
                height: SEAWEED_SIZE,
                color: "DarkBlue"
            },

            // top left seaweed barrier
            { 
                x: 0, 
                y: PUDDLE_SIZE * 2 + SEAWEED_SIZE * 2,
                width: SEAWEED_SIZE, 
                height: BUBBLE_SIZE * 2.5,
                color: "SeaGreen"
            },
            { 
                x: window.innerWidth * 0.3, 
                y: PUDDLE_SIZE * 2 + SEAWEED_SIZE * 2,
                width: SEAWEED_SIZE, 
                height: BUBBLE_SIZE * 2.5,
                color: "SeaGreen"
            },
            { 
                x: SEAWEED_SIZE, 
                y: PUDDLE_SIZE * 2 + SEAWEED_SIZE + BUBBLE_SIZE * 2.5,
                width: window.innerWidth * 0.3, 
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },

            // bottom left seaweed barrier
            { 
                x: 0, 
                y: window.innerHeight * 0.7,
                width: SEAWEED_SIZE, 
                height: window.innerHeight * 0.3,
                color: "SeaGreen"
            },
            { 
                x: window.innerWidth * 0.3, 
                y: window.innerHeight * 0.7,
                width: SEAWEED_SIZE, 
                height: window.innerHeight * 0.3,
                color: "SeaGreen"
            },
            { 
                x: SEAWEED_SIZE, 
                y: window.innerHeight * 0.7,
                width: window.innerWidth * 0.3, 
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { // deep water between seaweed bariers
                x: window.innerWidth * 0.29,
                y: PUDDLE_SIZE * 2 + SEAWEED_SIZE * 2 + BUBBLE_SIZE * 2.5,
                width: PUDDLE_SIZE, 
                height: window.innerHeight * 0.235,
                color: "DarkBlue"
            }
        ],




        [ //screen 2
            {
                x: 0, y: 0,
                width: window.innerWidth, height: SEAWEED_SIZE,
                color: "SandyBrown"
            },

            //seaweed boundaries starting from left
            { // first column  
                x: PUDDLE_SIZE * 3, 
                y: window.innerHeight * 0.2 + SEAWEED_SIZE,
                width: SEAWEED_SIZE, 
                height: window.innerHeight * 0.8 - SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { // second column top  
                x: BUBBLE_SIZE * 5, 
                y: window.innerHeight * 0.2 + SEAWEED_SIZE,
                width: SEAWEED_SIZE, 
                height: PUDDLE_SIZE * 3,
                color: "SeaGreen"
            },
            { // second column bottom  
                x: BUBBLE_SIZE * 5, 
                y: window.innerHeight * 0.6,
                width: SEAWEED_SIZE, 
                height: PUDDLE_SIZE * 3,
                color: "SeaGreen"
            },
            { // third column  
                x: BUBBLE_SIZE * 10, 
                y: window.innerHeight * 0.2 + SEAWEED_SIZE,
                width: SEAWEED_SIZE, 
                height: window.innerHeight * 0.6 - SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { // fourth column top  
                x: window.innerWidth * 0.6, 
                y: window.innerHeight * 0.2 + SEAWEED_SIZE,
                width: SEAWEED_SIZE, 
                height: PUDDLE_SIZE * 3,
                color: "SeaGreen"
            },
            { // fourth column bottom  
                x: window.innerWidth * 0.6, 
                y: window.innerHeight * 0.6,
                width: SEAWEED_SIZE, 
                height: PUDDLE_SIZE * 3,
                color: "SeaGreen"
            },
            { // fifth column top  
                x: window.innerWidth * 0.6 + BUBBLE_SIZE * 5, 
                y: SEAWEED_SIZE,
                width: SEAWEED_SIZE, 
                height: PUDDLE_SIZE * 3 + window.innerHeight * 0.2,
                color: "SeaGreen"
            },
            { // fifth column bottom  
                x: window.innerWidth * 0.6 + BUBBLE_SIZE * 5, 
                y: window.innerHeight * 0.6,
                width: SEAWEED_SIZE, 
                height: PUDDLE_SIZE * 3,
                color: "SeaGreen"
            },
            { // sixth column   
                x: window.innerWidth - PUDDLE_SIZE * 4, 
                y: window.innerHeight * 0.2 + SEAWEED_SIZE,
                width: SEAWEED_SIZE, 
                height: window.innerHeight * 0.8,
                color: "SeaGreen"
            },
            { // first row left   
                x: PUDDLE_SIZE * 3, 
                y: window.innerHeight * 0.2,
                width: BUBBLE_SIZE * 10 + SEAWEED_SIZE - PUDDLE_SIZE * 3, 
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { // first row middle   
                x: window.innerWidth * 0.6, 
                y: window.innerHeight * 0.2,
                width: BUBBLE_SIZE * 5, 
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { // first row right   
                x: window.innerWidth - PUDDLE_SIZE * 4, 
                y: window.innerHeight * 0.2,
                width: PUDDLE_SIZE * 4, 
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { // second row   
                x: BUBBLE_SIZE * 5, 
                y: window.innerHeight * 0.2 + PUDDLE_SIZE * 3,
                width: window.innerWidth * 0.6 + SEAWEED_SIZE, 
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { // third row left   
                x: BUBBLE_SIZE * 5, 
                y: window.innerHeight * 0.6,
                width: BUBBLE_SIZE * 5, 
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { // third row right   
                x: window.innerWidth * 0.6, 
                y: window.innerHeight * 0.6,
                width: BUBBLE_SIZE * 5, 
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { // fourth row   
                x: BUBBLE_SIZE * 5, 
                y: window.innerHeight * 0.6 + PUDDLE_SIZE * 3,
                width: window.innerWidth * 0.6 + SEAWEED_SIZE, 
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { // fifth row   
                x: 0, 
                y: window.innerHeight - SEAWEED_SIZE,
                width: window.innerWidth - PUDDLE_SIZE * 3, 
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },

            { // upper-left deep water
                x: PUDDLE_SIZE * 4, 
                y: SEAWEED_SIZE,
                width: PUDDLE_SIZE, 
                height: window.innerHeight * 0.2 - SEAWEED_SIZE,
                color: "DarkBlue"
            }
        ],


        [ // SCREEN 3 - PDF PAGE 1
            // Top sand boundary
            {
                x: 0, 
                y: 0,
                width: window.innerWidth, 
                height: SEAWEED_SIZE,
                color: "SandyBrown"
            },

            // seaweed
            { // first column
                x: 0, 
                y: SEAWEED_SIZE,
                width: SEAWEED_SIZE, 
                height: window.innerHeight * 0.5 - SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { // second column
                x: window.innerWidth * 0.2, 
                y: window.innerHeight * 0.3 + BUBBLE_SIZE,
                width: SEAWEED_SIZE, 
                height: window.innerHeight * 0.5 - SEAWEED_SIZE * 2 - BUBBLE_SIZE,
                color: "SeaGreen"
            },
            { // third column
                x: window.innerWidth * 0.5, 
                y: SEAWEED_SIZE,
                width: SEAWEED_SIZE, 
                height: window.innerHeight * 0.4 - SEAWEED_SIZE * 2,
                color: "SeaGreen"
            },
            { // fourth column
                x: window.innerWidth * 0.5 + BUBBLE_SIZE * 2, 
                y: window.innerHeight * 0.4 - SEAWEED_SIZE,
                width: SEAWEED_SIZE, 
                height: SEAWEED_SIZE * 4 + PUDDLE_SIZE,
                color: "SeaGreen"
            },
            { // fifth column
                x: window.innerWidth - SEAWEED_SIZE, 
                y: window.innerHeight * 0.2,
                width: SEAWEED_SIZE, 
                height: window.innerHeight * 0.8 - SEAWEED_SIZE,
                color: "SeaGreen"
            },

            { // first row
                x: window.innerWidth * 0.5, 
                y: window.innerHeight * 0.4 - SEAWEED_SIZE,
                width: BUBBLE_SIZE * 2, 
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { // second row
                x: window.innerWidth * 0.5, 
                y: window.innerHeight * 0.4 + SEAWEED_SIZE * 2 + PUDDLE_SIZE,
                width: BUBBLE_SIZE * 2, 
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { // third row
                x: window.innerWidth * 0.2, 
                y: window.innerHeight * 0.7 + SEAWEED_SIZE * 0.2,
                width: window.innerWidth * 0.6, 
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },
            { // forth row
                x: 0, 
                y: window.innerHeight - SEAWEED_SIZE,
                width: window.innerWidth, 
                height: SEAWEED_SIZE,
                color: "SeaGreen"
            },

            
            { // deep water section
                x: window.innerWidth * 0.8 + PUDDLE_SIZE, 
                y: window.innerHeight * 0.5,
                width: BUBBLE_SIZE * 5.7, 
                height: PUDDLE_SIZE,
                color: "DarkBlue"
            },

            { // left breakable barrier rock
                x: SEAWEED_SIZE,
                y: window.innerHeight * 0.5,
                width: PUSH_ROCK_SIZE, 
                height: window.innerHeight * 0.5 - SEAWEED_SIZE,
                color: "Silver"
            },
            { // right breakable barrier rock
                x: window.innerWidth * 0.8,
                y: window.innerHeight * 0.5,
                width: PUSH_ROCK_SIZE, 
                height: window.innerHeight * 0.5 - SEAWEED_SIZE,
                color: "Silver"
            }
        ]
    ];
    return barriers;
}

function createJumpPuddle2(canvas) {
    // Enter here
    const jumpPuddles = [
        [], // screen 0

        [ // screen 1
            {
            x: window.innerWidth - SEAWEED_SIZE * 2 - PUDDLE_SIZE,
            y: SEAWEED_SIZE * 1.6,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            color: "Magenta",
            id: "A",
            partnerId: "B"
            //direction: "left"
            },
            {
            x: window.innerWidth * 0.6,
            y: window.innerHeight - PUDDLE_SIZE * 2,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            id: "B",
            partnerId: "A"
            //direction: "up"
            },
            {
            x: window.innerWidth - PUDDLE_SIZE * 2,
            y: window.innerHeight * 0.6,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            id: "C",
            partnerId: "D"
            //direction: "up"
            },
            {
            x: window.innerWidth * 0.46,
            y: PUDDLE_SIZE * 2 + SEAWEED_SIZE,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            id: "D",
            partnerId: "C"
            //direction: "up"
            }
        ],
        [ // screen 2
            { // top right
            x: window.innerWidth - PUDDLE_SIZE * 1.5,
            y: window.innerWidth * 0.3,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            color: "Magenta",
            id: "A",
            partnerId: "B"
            //direction: "down"
            },
            { // bottom right
            x: window.innerWidth - PUDDLE_SIZE * 1.5,
            y: window.innerWidth * 0.9,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            color: "Magenta",
            id: "B",
            partnerId: "A"
            //direction: "down"
            },

            { // top left rectangle left
            x: BUBBLE_SIZE * 5 + SEAWEED_SIZE, 
            y: window.innerHeight * 0.2 + SEAWEED_SIZE + BUBBLE_SIZE * 4,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            color: "Magenta",
            id: "C",
            partnerId: "D"
            //direction: "right"
            },
            { // bottom middle
            x: BUBBLE_SIZE * 10 + SEAWEED_SIZE * 3, 
            y: window.innerHeight * 0.2 + SEAWEED_SIZE + BUBBLE_SIZE * 4,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            color: "Magenta",
            id: "D",
            partnerId: "C"
            //direction: "up"
            },

            { // directly to the left of top left rectangle 
            x: BUBBLE_SIZE * 4, 
            y: window.innerHeight * 0.2 + BUBBLE_SIZE * 5,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            color: "Magenta",
            id: "E",
            partnerId: "F"
            //direction: "down"
            },
            { // bottom right rectangle left
            x: window.innerWidth * 0.6 + SEAWEED_SIZE, 
            y: window.innerHeight * 0.6 + SEAWEED_SIZE,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            color: "Magenta",
            id: "F",
            partnerId: "E"
            //direction: "right"
            },
            { // bottom right rectangle right
            x: window.innerWidth * 0.6 + SEAWEED_SIZE + BUBBLE_SIZE * 3, 
            y: window.innerHeight * 0.6 + SEAWEED_SIZE + BUBBLE_SIZE,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            color: "Magenta",
            id: "G",
            partnerId: "H"
            //direction: "left"
            },
            { // top between 2 rectangles
            x: BUBBLE_SIZE * 12, 
            y: window.innerHeight * 0.2 + BUBBLE_SIZE * 2,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            color: "Magenta",
            id: "H",
            partnerId: "G"
            //direction: "up"
            },

            { // top left rectangle right
            x: BUBBLE_SIZE * 8 + SEAWEED_SIZE, 
            y: window.innerHeight * 0.2 + SEAWEED_SIZE + BUBBLE_SIZE * 5,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            color: "Magenta",
            id: "I",
            partnerId: "J"
            //direction: "left"
            },
            { // bottom left rectangle left
            x: BUBBLE_SIZE * 5 + SEAWEED_SIZE, 
            y: window.innerHeight * 0.6 + SEAWEED_SIZE,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            color: "Magenta",
            id: "J",
            partnerId: "I"
            //direction: "right"
            },

            { // bottom left rectangle right
            x: BUBBLE_SIZE * 8 + SEAWEED_SIZE, 
            y: window.innerHeight * 0.6 + SEAWEED_SIZE + BUBBLE_SIZE,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            color: "Magenta",
            id: "K",
            partnerId: "L"
            //direction: "left"
            },
            { // top right rectangle left
            x: window.innerWidth * 0.6 + SEAWEED_SIZE, 
            y: window.innerHeight * 0.2 + SEAWEED_SIZE + BUBBLE_SIZE * 4,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            color: "Magenta",
            id: "L",
            partnerId: "K"
            //direction: "right"
            },

            { // top right rectangle right
            x: window.innerWidth * 0.6 + SEAWEED_SIZE + BUBBLE_SIZE * 3, 
            y: window.innerHeight * 0.2 + SEAWEED_SIZE + BUBBLE_SIZE * 5,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            color: "Magenta",
            id: "M",
            partnerId: "N"
            //direction: "left"
            },
            { // left-most
            x: PUDDLE_SIZE, 
            y: window.innerHeight * 0.2 + BUBBLE_SIZE * 5,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            color: "Magenta",
            id: "L",
            partnerId: "K"
            //direction: "right"
            }
        ],
        [ // screen 3
            { // above first row of seaweed barriers
            x: window.innerWidth * 0.5 + SEAWEED_SIZE * 2, 
            y: window.innerHeight * 0.4 - SEAWEED_SIZE * 2 - PUDDLE_SIZE,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            color: "Magenta",
            id: "A",
            partnerId: "B"
            //direction: "right"
            },
            { // next to top left rocket
            x: window.innerWidth * 0.5 - BUBBLE_SIZE * 3, 
            y: SEAWEED_SIZE * 2,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            color: "Magenta",
            id: "B",
            partnerId: "A"
            //direction: "left"
            },

            { // right-most
            x: window.innerWidth - SEAWEED_SIZE * 4, 
            y: window.innerHeight * 0.4 - SEAWEED_SIZE - PUDDLE_SIZE,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            color: "Magenta",
            id: "C",
            partnerId: "D"
            //direction: "left"
            },
            { // below first row of seaweed barriers
            x: window.innerWidth * 0.5 + SEAWEED_SIZE * 2, 
            y: window.innerHeight * 0.4 + SEAWEED_SIZE,
            width: PUDDLE_SIZE,
            height: PUDDLE_SIZE,
            color: "Magenta",
            id: "D",
            partnerId: "C"
            //direction: "right"
            },

        ]
    ];
    return jumpPuddles;
}

function createInteractables2(canvas) {
    const interactableItems = [
        [ //screen 0
            { // pushable rock
                x: BUBBLE_SIZE * 7.5,
                y: SEAWEED_SIZE + BUBBLE_SIZE * 2.5,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE, 
                color: "Silver",
                type: pushBlock,
                activated: false
            },
            { // bubble
                x: BUBBLE_SIZE * 10,
                y: SEAWEED_SIZE,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "aqua",
                type: bubble,
                activated: false
            }
        ],
        [ // screen 1
            { // bubble
                x: window.innerWidth * 0.3 + SEAWEED_SIZE * 1.2, 
                y: PUDDLE_SIZE * 2 + SEAWEED_SIZE * 2.2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "aqua",
                type: bubble,
                activated: false
            },
            { // pushable rock
                // not showing up on screen
                x: window.width * 0.8,
                y: PUDDLE_SIZE * 2 + SEAWEED_SIZE * 2.2,
                width: PUSH_ROCK_SIZE,
                height: PUSH_ROCK_SIZE, 
                color: "Silver",
                type: pushBlock,
                activated: false
            }
        ],
        [ // screen 2
            { // bubble
                x: PUDDLE_SIZE * 5, 
                y: SEAWEED_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "aqua",
                type: bubble,
                activated: false
            },
        ],
        [ // screen 3
            { // left rocket (to hit right rock)
                x: BUBBLE_SIZE,
                y: SEAWEED_SIZE * 2,
                width: ROCKET_SIZE,
                height: ROCKET_SIZE,
                color: "red",
                type: signalFlare,
                activated: false
            },
            { // right rocket (to hit left rock)
                x: window.innerWidth * 0.8 - ROCKET_SIZE * 2,
                y: window.innerHeight - SEAWEED_SIZE * 2 - ROCKET_SIZE * 2,
                width: ROCKET_SIZE,
                height: ROCKET_SIZE,
                color: "red",
                type: signalFlare,
                activated: false
            },
            { // pushable rock
                x: window.innerWidth * 0.8 + PUDDLE_SIZE * 2, 
                y: window.innerHeight * 0.5 + PUDDLE_SIZE * 2,
                width: PUSH_ROCK_SIZE,
                height: PUSH_ROCK_SIZE, 
                color: "Silver",
                type: pushBlock,
                activated: false
            }

        ]
    ];
    return interactableItems;
}

function createEnemies2(canvas) {
    const enemies = [
        [ // screen 0, urchins
            { // top left urchin
                x: 0,
                y: SEAWEED_SIZE * 1.2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // top middle 1 urchin
                x: BUBBLE_SIZE,
                y: SEAWEED_SIZE * 1.2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // top middle 2 urchin
                x: BUBBLE_SIZE * 2,
                y: SEAWEED_SIZE * 1.2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // top right urchin
                x: BUBBLE_SIZE * 3,
                y: SEAWEED_SIZE * 1.2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // bottom left urchin
                x: 0,
                y: SEAWEED_SIZE + BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // bottom middle 1 urchin
                x: BUBBLE_SIZE,
                y: SEAWEED_SIZE + BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // bottom middle 2 urchin
                x: BUBBLE_SIZE * 2,
                y: SEAWEED_SIZE + BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // bottom middle 3 urchin
                x: BUBBLE_SIZE * 3,
                y: SEAWEED_SIZE + BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // bottom middle 4 urchin
                x: BUBBLE_SIZE * 4,
                y: SEAWEED_SIZE + BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // bottom right urchin
                x: BUBBLE_SIZE * 5,
                y: SEAWEED_SIZE + BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            }
        ],
        [ // screen 1
            {
                x: window.width * 0.5,
                y: SEAWEED_SIZE * 1.1,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "Crimson"
            },
            {
                x: window.width * 0.5,
                y: SEAWEED_SIZE * 1.2 * PUDDLE_SIZE,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "Crimson"
            }
        ],
        [ // screen 2
            {
                x: 0, 
                y: window.innerHeight * 0.2 + BUBBLE_SIZE * 5,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "Crimson"
            },
            {
                x: PUDDLE_SIZE * 2, 
                y: window.innerHeight * 0.2 + BUBBLE_SIZE * 5,
                width: PUDDLE_SIZE,
                height: PUDDLE_SIZE,
                color: "Crimson"
            }
        ],
        [ // screen 3
            { // top left 1
                x: SEAWEED_SIZE, 
                y: BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // top left 2
                x: SEAWEED_SIZE + BUBBLE_SIZE, 
                y: BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // top left 3
                x: SEAWEED_SIZE + BUBBLE_SIZE * 2, 
                y: BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // top left 4
                x: SEAWEED_SIZE + BUBBLE_SIZE * 3, 
                y: BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // top left 5
                x: SEAWEED_SIZE + BUBBLE_SIZE * 4, 
                y: BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // top left 6
                x: SEAWEED_SIZE + BUBBLE_SIZE * 5, 
                y: BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // top left 7
                x: SEAWEED_SIZE + BUBBLE_SIZE * 6, 
                y: BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // top left 8
                x: SEAWEED_SIZE + BUBBLE_SIZE * 7, 
                y: BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // top left 9
                x: SEAWEED_SIZE + BUBBLE_SIZE * 8, 
                y: BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // top left 10
                x: SEAWEED_SIZE + BUBBLE_SIZE * 9, 
                y: BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // top left 11
                x: SEAWEED_SIZE + BUBBLE_SIZE * 10, 
                y: BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // top left 12
                x: SEAWEED_SIZE + BUBBLE_SIZE * 11, 
                y: BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // top left 13
                x: SEAWEED_SIZE + BUBBLE_SIZE * 12, 
                y: BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // top left 14
                x: SEAWEED_SIZE + BUBBLE_SIZE * 13, 
                y: BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // top left 15
                x: SEAWEED_SIZE + BUBBLE_SIZE * 14, 
                y: BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // top left 16
                x: SEAWEED_SIZE + BUBBLE_SIZE * 15, 
                y: BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            
            { // first in column 
                x: window.innerWidth * 0.8 + PUDDLE_SIZE - BUBBLE_SIZE, 
                y: window.innerHeight * 0.2 + SEAWEED_SIZE,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // second in column 
                x: window.innerWidth * 0.8 + PUDDLE_SIZE - BUBBLE_SIZE, 
                y: window.innerHeight * 0.2 + SEAWEED_SIZE + BUBBLE_SIZE,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // third in column 
                x: window.innerWidth * 0.8 + PUDDLE_SIZE - BUBBLE_SIZE, 
                y: window.innerHeight * 0.2 + SEAWEED_SIZE + BUBBLE_SIZE * 2,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // fourth in column 
                x: window.innerWidth * 0.8 + PUDDLE_SIZE - BUBBLE_SIZE, 
                y: window.innerHeight * 0.2 + SEAWEED_SIZE + BUBBLE_SIZE * 3,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },

            { // second in row 
                x: window.innerWidth * 0.8 + PUDDLE_SIZE, 
                y: window.innerHeight * 0.2 + SEAWEED_SIZE,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // third in row 
                x: window.innerWidth * 0.8 + PUDDLE_SIZE + BUBBLE_SIZE, 
                y: window.innerHeight * 0.2 + SEAWEED_SIZE,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // fourth in row 
                x: window.innerWidth * 0.8 + PUDDLE_SIZE + BUBBLE_SIZE * 2, 
                y: window.innerHeight * 0.2 + SEAWEED_SIZE,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // fifth in row 
                x: window.innerWidth * 0.8 + PUDDLE_SIZE + BUBBLE_SIZE * 3, 
                y: window.innerHeight * 0.2 + SEAWEED_SIZE,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // sixth in row 
                x: window.innerWidth * 0.8 + PUDDLE_SIZE + BUBBLE_SIZE * 4, 
                y: window.innerHeight * 0.2 + SEAWEED_SIZE,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },
            { // seventh in row 
                x: window.innerWidth * 0.8 + PUDDLE_SIZE + BUBBLE_SIZE * 5, 
                y: window.innerHeight * 0.2 + SEAWEED_SIZE,
                width: BUBBLE_SIZE,
                height: BUBBLE_SIZE,
                color: "Crimson"
            },

        ]
    ];
    return enemies;
}

function populateSaves2(canvas){
    const lvl2Saves = [
    const lvl2Saves = [
        {
            screen: 0,
            x: window.innerWidth - 175,
            y: window.innerHeight - 125,
        },
        {
            screen: 1,
            x: window.innerWidth - 175,
            y: window.innerHeight - 450,
        },
        {
            screen: 2,
            x: window.innerWidth - 175,
            y: window.innerHeight - 600,
        },
    ];
    return lvl2Saves;
}

//populateSaves(canvas) {
const level2spawn = [
    {
        screen: 0,
        x: window.innerWidth - SEAWEED_SIZE * 3,
        y: window.innerHeight / 2,
    },
    {
        screen: 1,
        x: window.innerWidth - SEAWEED_SIZE * 3,
        y: PUDDLE_SIZE * 2 + SEAWEED_SIZE * 2,
    },
    {
        screen: 2,
        x: window.innerWidth - SEAWEED_SIZE * 3,
        y: SEAWEED_SIZE * 2,
    },
    {
        screen: 3,
        x: window.innerWidth - SEAWEED_SIZE * 3,
        y: SEAWEED_SIZE * 2,
    }
];