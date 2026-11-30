// Declare the variable xCoordinates and assign it an empty array.
let xCoordinates = [];

function setup() {
  createCanvas(400, 600);

  // Add elements to the array using a loop.
  for (let x = 20; x < 600; x += 20) {
    xCoordinates.push(x);
  }

  describe(
    'Four white circles in a horizontal line on a gray background. The circles move randomly.'
  );
}

function draw() {
  background(200);

  for (let i = 0; i < xCoordinates.length; i += 1) {
    // Update the element at index i.
    xCoordinates[i] += random(-1, 1);

    // Use the element at index i to draw a circle.
    circle(xCoordinates[i], 50, 20);
  }
}