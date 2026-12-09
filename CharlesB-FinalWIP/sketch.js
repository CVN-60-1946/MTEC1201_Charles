//Charles B.
// 12/9/26
//Railway Disaster Index W.I.P 1 & 2

//Created to show what a railway disaster look like while showing the severity, casualties, costs, and other things that don't get mentioned.
//It is a WIP so it's obviously not done yet.

let folder;
let pictures = []; //the brackets are like holding cells for the numbers assigned to the pictures, learned that through blind luck and some classic "f'ing around and finding out"
//^ Best part is that it is super easy to expand
let showingFolder = true; // true = shows the placeholder folder png, false = show one of the picture's of the K4 in order instead of the folder
let next = 0; // which picture will pull up on the next click.
let openSound; //the sound of the opening of the file
let closeSound; //the sound of the closing of the file

let steam;  //steam looping sounds
let steamStarted = false;
let autoCycle = false;   // shift toggles this
let nextChange = 0;      // when the auto-cycle should switch pictures
let slideTime = 400;       // how long each slide takes (milliseconds)
let slideDirection = 1;    // side the picture will leave toward: 1 = right, -1 = left
let inDirection = -1;      // side the new picture enters from
let lastChange = -10000;   // timer of when the last swap happened
let desk; //The WorkDesk
let showInstructions = false;

let manualPending = false;   // true while a clicked picture is sliding out
let bob = 0;


async function setup()
{
    createCanvas(1000, 600);
    background(105, 105, 105);
    imageMode(CENTER);
    textAlign(CENTER);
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
    steam.volume = 0.2;  // 0 to 1, keeps it in the background
}

function draw() {
  image(desk, width / 2, height / 2, width, height);
  
    // swap pictures when the timer runs out, or when a click's slide-out finishes
    if ((autoCycle || manualPending) && millis() > nextChange)
    {
        if (manualPending)
        {
            next = (next + 1) % pictures.length;   // clicking goes in order
            manualPending = false;
        }
        else
        {
            pickNext();                            // auto-cycle stays random
        }

        openSound.currentTime = 0;
        openSound.play();
        inDirection = -slideDirection;  //side the new picture enters from is equal to the side the picture will leave toward: 1 = right, -1 = left 
        slideDirection = random([1, -1]);
        lastChange = millis();
        nextChange = millis() + random(2000, 4000);
    }

    let slideOffset = 0;
    let untilChange = nextChange - millis();
    let sinceChange = millis() - lastChange; //millis() - 10,000 since the lastChange is the timer of when the last swap occured

    if ((autoCycle || manualPending) && untilChange < slideTime) //If autocyle and manual pending are true, AND until the change timer is less than the slide time then..
        slideOffset = slideDirection * (1 - untilChange / slideTime) * width;  // "Zero will equal 1, times (1 minus Untiil Change divided by 400) times the width"
    else if (sinceChange < slideTime) //otherwise (if since change is less than slide time), then..
        slideOffset = inDirection * (1 - sinceChange / slideTime) * width; // "Zero will equal 1 times (1 minuts sinceChange divided by 400) times width"
        
    bob = sin(millis() / 900) * 4;
    
    //^this seems a little hard, but let me break it down barney style:
    //millis() gives increasing numbers (in milliseconds, obvi) since the project was opened and went live,
    //900 controls the speed by dividing the increasing number by.. well, 900,
    //sine takes the number given by millis() / 900 and returns it, so it turns into an into an endless and smooth wave,
    //and 4 sets the distance via pixels, in this case: -4 and +4 pixels.
    //Cosine works too but tangent kinda breaks it by shooting it downwards then reseting it, funny for a meme but pointless otherwise.
    //without sin or cos, the image would just slowly drop until it hit the bottom of the image and reset back to it's og position eventually.
    
    cursor(overFolder() ? HAND : ARROW); //Sets the cursor from an arrow to a hand when passing over the hitbox
            // the "?" is basically the evaluator, it checks if the cursor went over the folder, if it did, then turn the arrow into a hand.
    if (showingFolder)
    {
        image(folder, width / 2, height / 2 + bob); //If showing the folder, divide it's width by 2, divide its height by 2 and then add bobbing.
    }
    else
    {
        drawScaled(pictures[next], width / 2 + slideOffset, height / 2 + bob); //otherwise, draw the scaled image, divide its width by 2 and add 0, divide it's height by 2 and then add bobbing.
    }

  fill(255);
  textSize(16);
  text("Hold B for instructions", width / 2, height - 20);

  rect(250, height - 72.5, 500, 30); //company box: This shows the name of the company or companies the accident happened under.
  fill(0);
  textSize(25);
  text("*Company Name here*", width / 2, height - 50); //This will change with each different Image since each accident isn't under the same company.

  fill(255);
  rect(250, 40, 500, 70); //Railway Disaster Index nameplate
  fill(0);
  textSize(25);
  text("Railway Disaster Index\n*Accident Name Here*", width / 2, 65);

  fill(255); //The Left most Box: This shall include the cause of the accident, and the cost of the damages if listed, not shown yet.
  rect(5, 200, 250);
  fill(0);
  textSize(25);
  text("Causes & Costs", 125, 225);
  textSize(15.5)
  text("Cause(s): \nN/A\n\nCost:Too Phaking Much\n$N/A worth of Railroad equipment\nwas damaged or destroyed.", 125, 275);

  fill(255); //The Right most box: Inlcudes the death count and the severity that will be measured out of 10, not shown yet.
  rect(745, 200, 250);
  fill(0);
  textSize(25);
  text("Deaths & Severity", 875, 225);
  textSize(15.5)
  text("Severity:\n0/10\n\nReason: Nothing here is final.\n\n(Known) Casualties:\n30k Previous Versions,\nAn Internet Router\nMy God Damn Saves.", 875, 275);


  // instructions, only while B is held
  if (showInstructions)
    {
        fill(0, 0, 0, 200);   //a dark yet slightly see-through box
        rect(width / 2 - 300, 100, 600, 140, 15);

        fill(255);
        textSize(15);
        text("Railway Disaster Index\n\nCLICK the folder open a railway disaster\nSPACE to close the picture\nSHIFT to turn auto-cycle on/off", width / 2, 140);
    }
}

function overFolder() //Hitbox function, we've done this before.
{
    return showingFolder &&
    mouseX > width / 2 - folder.width / 2 &&
    mouseX < width / 2 + folder.width / 2 &&
    mouseY > height / 2 + bob - folder.height / 2 &&
    mouseY < height / 2 + bob + folder.height / 2;
}
  if (showingFolder)
    {
        if (overFolder())          // only opens if the click lands on the folder
        {
            showingFolder = false;
            openSound.currentTime = 0;
            openSound.play();
        }
    }
  else if (!manualPending) //Otherwise...
    {
        manualPending = true; //set manual pending to true and
        nextChange = millis() + slideTime; //nextChange will now be equal to millis() + 400.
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
  else if (!manualPending)         // ignores clicks while a slide-out is running
    {
        manualPending = true;
        nextChange = millis() + slideTime;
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
            nextChange = millis() + random(2000, 4000); //radomizes the pictures shown when timer runs out
            lastChange = -10000;   // so no slide-in plays when you first press Shift
            nextChange = millis() + random(2000, 4000);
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
function pickNext()
{
    let n;
    do
    {
        n = floor(random(pictures.length));
    }
    
    while (n === next && pictures.length > 1);
    next = n;
}

function keyReleased() {
  if (key === "b" || key === "B")
    {
        showInstructions = false;
    }
}

//the "Image scaler" system from a War on the Sea project called "The Battle for the Medditerranian" where the modder used a simiar system for their icons in game(since discontinued because he lost passion for it).
//the notes below are what I Understand from it.
function drawScaled(img, x, y) //drawScaled is a custom variable that I used for the images and the bobbing.
{
    let maxW = width * 0.5;    //the biggest allowed width is half the canvas on the x axis (500)
    let maxH = height * 0.5;   //the biggest allowed height is half the canvas on the y axis (300)

    //this is how much to shrink so it fits in the box, the 1 stands for "never enlarge" so that the image doesnt take up the whole screen.
    let s = min(maxW / img.width, maxH / img.height, 1);
    //^ is saying "let s BE the minimum value when comparing these numbers(maximum width divided by image width, and the maximum height divided by image height, and never enlarge)."
    image(img, x, y, img.width * s, img.height * s);
}