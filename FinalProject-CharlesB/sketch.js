//Charles B.
// 12/16/26
//Railway Disaster Index

//Created to show what a railway disaster look like while showing the severity, casualties, costs, and other things that don't get mentioned.

let folder;
let pictures = []; //the brackets are like holding cells for the numbers assigned to the pictures, learned that through blind luck and some classic "f'ing around and finding out"
//^ Best part is that it is super easy to expand
let showingFolder = true; // true = shows the folder, false = shows a picture and its info boxes
let next = 0; //the number of the picture on screen (it changes when a swap happens)
let openSound; //the sound of the opening of the file
let closeSound; //the sound of the closing of the file

let steam;  //steam looping sounds (loaded but not used right now)
let steamStarted = false;
let autoCycle = false;   // shift toggles this
let nextChange = 0;      // when the auto-cycle should switch pictures
let slideX = 0;   // how far the picture is pushed to the right (it shrinks back to 0)
let desk; //The WorkDesk
let showInstructions = false;

let bob = 0;

let info = [];

async function setup()
{
    createCanvas(1000, 600);
    background(105, 105, 105);
    imageMode(CENTER);
    textAlign(CENTER);


    for (let i = 0; i < 7; i++)
    //let i = 0 is the starting point, It creates a counter called i and sets it to 0.
    //i < 7 is the question asked before every pass: "is i still less than 7?" If yes, the loop runs again. If no, it stops.
    //i++ is what happens after each pass. It adds 1 to i.
    {
        info[i] = { //The template for the information boxes to follow, each number is tied to a picture.
            title: "Accident Name Here",
            company: "Company Name Here",
            cause: "N/A",
            cost: "$N/A",
            severity: "0",
            reason: "N/A",
            casualties: "N/A"
        };
    }

    info[0] = {
        title: "K4 Pacific: Minor Damage", //K4-bundle 1
        company: "Pennsylvania Railroad",
        cause: "Likely Wear and Tear.",
        cost: "Most likely Thousands of USD.",
        severity: "2",
        reason: "Lack of non-repairable\ndamage.",
        casualties: "A random CEO's wallet."
    };

    info[1] = {
        title: "K4 Pacific: Stuck in Floodwater", //K-4 Bundle 2
        company: "Pennsylvania Railroad",
        cause: "Either Influx of rain or\na nearby river overfilling.",
        cost: "Most likely\nHundred-Thousands of USD.",
        severity: "3",
        reason: "The worst that'll happen\nis a cold.",
        casualties: "None known/reported."
    };

    info[2] = {
        title: "Big Bayou Canot Derailment(1993)", //Big Bayou Bundle
        company: "Amtrak",
        cause: "A barge hit the swing\nbridge and bent the\ntracks, so the train derailed while\npassing over it.",
        cost: "10-30 Million USD in 1993.",
        severity: "8",
        reason: "Caused the change in\nTugboat policies and\ngetting lost at night.",
        casualties: "47 Dead, 103 Injured."
    };

    info[3] = {
        title: "Hinton Collision(1986)", //Hinton Bundle
        company: "Canadian National & VIA Rail",
        cause: "A freight train ran a\nred signal and hit a\npassenger train head-on.",
        cost: "Several Million Canadian Dollars\nNo Reliable Cost posted.",
        severity: "9",
        reason: "Exposed Several safety\nflaws in Canadian National.",
        casualties: "23 Dead, 71 Injured."
    };

    info[4] = {
        title: "Amagasaki Derailment(2005)", //Amagasaki Bundle
        company: "JR West",
        cause: "A (7 minute) late train oversped\non a curve and hit an\napartment building while trying\nto make up for lost time.",
        cost: "$10-20 Billion Yen\n(90-180 Million USD)",
        severity: "10",
        reason: "Showed the dangers of\noverspeeding with trains\nin Japanese work culture.",
        casualties: "107 Dead, 562 Injured."
    };

    info[5] = {
        title: "Washington Metro Collision(2009)", //Washington Metro Bundle
        company: "Washington Metro",
        cause: "A technical bug let an\nautomated train rear-end\nanother train.",
        cost: "$22.5 Million USD",
        severity: "8",
        reason: "Showed the dangers of\nAI Powered equipment.",
        casualties: "9 Dead, 80 Injured."
    };

    info[6] = {
        title: "Chase, Maryland Collision(1987)", //Chase Maryland Bundle
        company: "Amtrak & Conrail",
        cause: "Amtrak hit Conrail\nlocomotives at high speed;\nConrail crew were smoking\nmarijuana on duty.",
        cost: "$10-20 Million USD in 2026\n(in 1987, it would be lower)",
        severity: "10",
        reason: "Showcased the Dangers\nof drug usage(don't do it)",
        casualties: "16 Dead, 174 Injured."
    };

    //I wanted to add 5 more bundles but i didn't because i wanted it to be small and compact.

    folder = await loadImage("assets/placeholder_folder.png"); //might get rid of this tbh
    pictures[0] = await loadImage("assets/K4_derailed.png"); //This and the "first" image are placeholders that will be replaced by other derailments
    pictures[1] = await loadImage("assets/K4_Flooded.png");

    pictures[2] = await loadImage("assets/Big_Bayou.png");  //NUTSHELL: An Amtrak passenger train was delayed and a tugboat pushing a barge accidentally hit the Big Bayou canot swingbridge and bent the tracks, causing the train to derail.
    pictures[3] = await loadImage("assets/Hinton_Collision.png"); //NUTSHELL: A Canadian National overran a red signal and head on collided with a VIA Rail passenger train.
    pictures[4] = await loadImage("assets/Amagasaki_Derail.png"); //NUTSHELL: A Japanese passenger train was running a few minutes late when it oversped on a curve and collided into an apartment complex.
    pictures[5] = await loadImage("assets/Washington_DC_Collision.png"); //NUTSHELL: An AI Controlled metro rear-ended a human controlled metro due to a technical bug.
    pictures[6] = await loadImage("assets/Chase_Maryland.png"); //NUTSHELL: An Amtrak passenger train rear-ended ConRail locomotives at high speed because the ConRail crew were stoned on marijuana.
    desk = await loadImage("assets/Workdesk.png");
    textSize(20);

    openSound = new Audio("assets/page_open.mp3"); //loads the MP3 file from Assets, and ".play()" plays the audio.
    closeSound = new Audio("assets/folder_close.mp3"); 
    //obtained all audio from here: https://pixabay.com/sound-effects/search/page-turn/, or freesounds.org

    steam = new Audio("assets/steam_hiss.mp3"); //Might get rid of this since it doesn't fit anymore
    steam.loop = true;   // repeats forever
    steam.volume = 0.1;  // 0 to 1, keeps it in the background
}

function draw() {
  image(desk, width / 2, height / 2, width, height);
  
    // auto-cycle: when the timer runs out, show a random picture
    if (autoCycle && millis() > nextChange)
    {
        pickNext();
        nextChange = millis() + random(2000, 4000);
    }

    // the sliding rework: slideX shrinks by 30 every frame until it reaches the center, once it hit zero, it will stay put (bobbing doesnt count)
    if (slideX > 0)
    {
        slideX = slideX - 30;
    }

    bob = sin(millis() / 900) * 4;
    
    //^this seems a little hard, but let me break it down barney style:
    //millis() gives increasing numbers (in milliseconds, obvi) since the project was opened and went live,
    //900 controls the speed by dividing the increasing number by.. well, 900,
    //sine takes the growing number given by millis() / 900 and returns a different one, so it turns into a swing between 1 and -1 forever,
    //and 4 sets the distance via pixels, in this case: -4 and +4 pixels.
    //cos() works too: it's the same wave, starting at the top of its swing instead of the middle.
    //tan() doesn't work: it shoots off toward huge positive and negative numbers, so the picture would fly off screen faster than the German airforce flying off the radar after the US bombed the airfields to hell.
    //without sin or cos (a wave), or millis() / 900 * 4, the image would just slowly drop and never come back
    
    cursor(overFolder() ? HAND : ARROW); //Sets the cursor from an arrow to a hand when passing over the hitbox
    //overFolder() returns true or false, The "?" picks HAND if true, ARROW if false.
    if (showingFolder)
    {
        image(folder, width / 2, height / 2 + bob); //draws the folder at the center of the canvas, moved up/down by the bob
    }
    else
    {
        drawScaled(pictures[next], width / 2 + slideX, height / 2 + bob); //Same center spot, shifted right by slideX (0 when not sliding)
        //oh and the info boxes and stuff go here.
        let d = info[next];   // d is a nickname for data and it grabs the information bundle (up top) for whichever picture is showing.

        fill(255);
        rect(250, height - 72.5, 500, 30); //company box: This shows the name of the company or companies the accident happened under.
        fill(0);
        textSize(25);
        text(d.company, width / 2, height - 50); //This will change with each different Image since each accident isn't under the same company.

        fill(255);
        rect(250, 40, 500, 70); //Railway Disaster Index nameplate
        fill(0);
        textSize(25);
        text("Railway Disaster Index\n" + d.title, width / 2, 65);

        fill(255); //The Left most Box: This shall include the cause of the accident, and the cost of the damages if listed.
        rect(5, 200, 250);
        fill(0);
        textSize(25);
        text("Causes & Costs", 125, 225);
        textSize(15.5);
        text("Cause(s): \n" + d.cause + "\n\nCost:\n" + d.cost, 125, 275);

        fill(255); //The Right most box: Inlcudes the death count and the severity that will be measured out of 10.
        rect(745, 200, 250);
        fill(0);
        textSize(25);
        text("Deaths & Severity", 875, 225);
        textSize(15.5);
        text("Severity:\n" + d.severity + "/10\n\nReason: " + d.reason + "\n\n(Known) Casualties:\n" + d.casualties, 875, 275);
    }

  //instructions, only while B is held
  if (showInstructions)
    {
        fill(0, 0, 0, 200);   //a dark yet slightly see-through box
        rect(width / 2 - 300, 100, 600, 250, 15);

        fill(255);
        textSize(15);
        text("Railway Disaster Index\n\nCLICK the folder to open a railway disaster\nCLICK again to go to the next one\nSPACE to close the picture\nSHIFT to turn auto-cycle on/off\n\nSEVERITY SCALING:\n1-3 = Minor accidents\n4-6 = Moderate Accidents\n7-9 = Borderline National Tragedies\n10 = National/International Tragedies.", width / 2, 140);
    
    }

  fill(255);
  textSize(25);
  text("Hold B for instructions", width / 2, height - 20);

}

// shows picture number n, plays the page sound, and starts the slide-in
function changeTo(n)
{
    next = n;
    slideX = 600;   // start 600 pixels to the right; draw() moves it back to 0
    openSound.currentTime = 0;
    openSound.play();
}

function overFolder() //Hitbox function, we've done this before.
{
    return showingFolder &&
    mouseX > width / 2 - folder.width / 2 &&
    mouseX < width / 2 + folder.width / 2 &&
    mouseY > height / 2 + bob - folder.height / 2 &&
    mouseY < height / 2 + bob + folder.height / 2;
}

function mousePressed() {
if (showingFolder)
    {
        if (overFolder())          // only opens if the click lands on the folder
        {
            showingFolder = false;
            openSound.currentTime = 0;
            openSound.play();
        }
    }
   else
    {
        changeTo((next + 1) % pictures.length);   // clicking goes in order; % wraps back to 0 after the last one
    }
}

function keyPressed() {

  if (key === "b" || key === "B")
    {
        showInstructions = true;
    }
  else if (key === "Shift")
    {
    // toggle's auto-cycle on and off
    autoCycle = !autoCycle;
    if (autoCycle)
    {
        showingFolder = false;
        nextChange = millis() + random(2000, 4000); //the first auto swap happens 2 to 4 seconds from now. this line was repeated twice in the original
    }
    }
    
    else if (key === " ")
    {
    if (!showingFolder)
        {
            showingFolder = true;
            autoCycle = false;
            closeSound.currentTime = 0;
            closeSound.play();
    }
  }
}

// choose a random picture, but never the same one twice in a row.
function pickNext()   //this was a second function named changeTo, which broke the whole sketch
{
    let n = floor(random(pictures.length));
    if (n === next)
    {
        n = (n + 1) % pictures.length;   // same picture? then use the one after it
    } //the % wraps it up like a torttila style torttila chip... wait a minute.
    changeTo(n);
}

function keyReleased() {
  if (key === "b" || key === "B")
    {
        showInstructions = false;
    }
}

//the "Image scaler" system from a War on the Sea project called "The Battle for the Medditerranian" where the modder used a simiar system for their icons in game(since discontinued because he lost passion for it).
//the notes below are what I Understand from it.
function drawScaled(img, x, y)
{
    let h = img.height * 500 / img.width;   // same shape, but 500 wide
    image(img, x, y, 500, h);
}
