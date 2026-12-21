/*
<><><><><><><><><><><><><><><><><><><><><><><><>
 FOR LOOPS
 _______________________________________________
 FOR LOOP STRUCTURE:
 
 for (initialize; boolean test; increment)
 {
   //statements;
 }
 _______________________________________________
 Reference:
 https://p5js.org/reference/p5/for/
 <><><><><><><><><><><><><><><><><><><><><><><><>
 */

 function setup() 
 {
   createCanvas(1000, 4000);
 }
 
 function draw() 
 {
    background(140, 100, 220);
  
 
   //for loop drawing vertical lines from left to right
   for (let i = 0; i < width; i = i + 30) 
   {
     circle(i, 0, 10);
   }
 
   //for loop drawing horizontal lines from top to bottom
   for (let i = 0; i < height; i = i + 20) 
   {
     circle(0, i, 10);
   }
 }