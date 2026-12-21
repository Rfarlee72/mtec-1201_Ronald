/*
<><><><><><><><><><><><><><><><>
	STATIC vs DYNAMIC

	Introducing...
	- draw() function
	- basic input: mouseX, mouseY
<><><><><><><><><><><><><><><><>
*/

//the code in setup block runs once
function setup() 
{
	createCanvas(800, 600);
}

//the code in draw block runs repeatedly
function draw() 
{
	background(200, 200, 200);
	
	//a STATIC line
	line (0, 0, 1000, 500);
	
  

	//a DYNAMIC line
	line(400, 300, mouseX);
	
  fill(200, 34, 0);
	
  //ellipse following mouse position
	ellipse(mouseX, 200, 50, 400);

  //a DYNAMIC line
	line(400, 300, mouseX, mouseY);

	 fill(255, 167, 0);

	//ellipse following mouse position
	ellipse(mouseX, mouseY, 50, 400);

  
}