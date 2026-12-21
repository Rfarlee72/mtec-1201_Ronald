
let balls = [];
let ballsAmt = 6;
let emoji;
let emoji1;
let colors = ["yellow", "green", "blue", "red", "orange", "purple"]
let emojis = [];
let position = 0;

function preload() {
  happy = loadImage("Smile.jpg");
  emojis.push(happy);

  silly = loadImage("Emoji_Silly.png");
  emojis.push(silly);

  sad = loadImage("Sad.jpg");
  emojis.push(sad);

  anger = loadImage("Anger.jpg");
  emojis.push(anger);

  excited = loadImage("Hyped_Up.jpg");
  emojis.push(excited);
  
  fear = loadImage("Scared.jpg");
  emojis.push(fear);
}

function setup() {
  createCanvas(1000, 600);
  for (let i = 0; i < ballsAmt; i++) {
    let x = random(width);
    let y = random(height);
    let size = random(10, 100);
    let color = [random(255), random(255), random(255), 50];
    balls.push(new Ball(x, y, size, color));
  }
  emoji1 = new Emoji(20, 20, 100, emojis[0]);
  /*
  ball = new Ball(100, 200, 20, "blue");
  ball2 = new Ball(300, 300, 50, "red");*/

  //print(ball);
  //print(ball.x, ball.y, ball.size);
}

function draw() {
  background(colors[position]);
  emoji1.show();
  emoji1.move();
  for (let i = 0; i < ballsAmt; i++) {
    balls[i].show();
    balls[i].move();
  }
  /*
  fill("blue");
  ellipse(ball.x, ball.y, ball.size);
  ellipse(ball2.x, ball2.y, ball2.size);
  ball.x += random(-5, 5);*/
}

function keyPressed() {
  if (key === "a") {
    position = position - 1;
    emoji1.img = emojis[position];
  }
  if (key === "d") {
    position = position + 1;
    emoji1.img = emojis[position];
  }
}

class Ball {
    // SIMILAR TO "SETUP" FUNCTION, initializing values/attributes
    constructor(tempX, tempY, tempSize, tempColor) {
      this.x = tempX;
      this.y = tempY;
      this.size = tempSize;
      this.color = tempColor;
    }

    // NOTE: not including the word "function"
    show() {
      fill(this.color);
      noStroke();
      ellipse(this.x, this.y, this.size);
    }

    move() {
      this.x += random(-20, 20);
      this.y += random(-20, 20);
    }

}

class Emoji {
  constructor(tempX, tempY, tempSize, tempImg) {
    this.x = tempX;
    this.y = tempY;
    this.size = tempSize;
    this.img = tempImg;
  
  }
  show() {
    image(this.img, this.x, this.y, this.size, this.size);
  }
  move() {
    this.x += random(-5, 5);
    this.y += random(-5, 5);
  }
}