let img;
let x;
let y;

// runs before setup, to load our images & assets
function preload() {
  img = loadImage('SunFlow.jpg');
  // myFont = loadFont(myfont.otf);
}

function setup() {
  createCanvas(600, 600);
  x = 0;
  y = 0;
}

function draw() {
  background(300);
  // image() draws the img with x, y coordinate, an width and  height
  image(img, x, y, 50, 50);

  // text() with extra commands for changing attributes
  textSize(45);
  textFont("Brasika");

  // textFont(myFont); if you use your own imported font
  textAlign(CENTER);
  fill(200, 50, 0);
  ms = millis()
  if(ms > 3000){
    text("Rising to Setting", 400, 200);
  }
  x++; // x = x + 1
  y++; // y = y + 1
}