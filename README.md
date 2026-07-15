# Etch-a-Sketch
<<<<<<< HEAD
**[Live demo]https://taariq-06.github.io/Etch-a-Sketch/
=======
https://taariq-06.github.io/Etch-a-Sketch/
>>>>>>> c6158bacd753cd73d40201a4b4c1c4fef9383f85

The project tasked me to create a sketch-like programe using JavaScript as part of JavaScript module in the Foundations course of the Odin Project Curriculum.

The user is prompted to choose the amount of squares per side from 1-100. The program generates the grid and allows uses to hover over each square, leaving a pixelated trail behind simulating a sketch-pad.

This was quite simply done dynamically with JavaScript. A for loop generates the grid according to user input. The grid can be changed dynamically at anytime by clicking the "change grid" button and re-entering the desired squares per side. A mouseover event listener creates the trail of colour from hovering above the squares.

The challenge came from the extra-credit section of the project brief. The tasks were to randomize the colours for each square hovered over. Furtheremore, each square's opacity must increase by 10% with each interaction over the specific square.

I solved the first challenge by creating a function to randomize a number between 1-256. I then created another function to create a random colour using RGB format. This function called the previous function 3 times and returned the result in the format RGB(random-number, random-number, random-number). This dynamically created a random color each time. All I had to assign this to a variable in my drawing function and call it in my mouseover event listener.

The biggest challenge was getting the colours to increase opacity. I learnt about the "+" prefix operand that is placed before the value (eg. +e.style.opacity) to convert a string to a number. This way, i was able to dynamically increase the opacity by taking the original opacity of each individual square and increase it by 10% (0.1) each time when hovered over until it reached max opacity (1) and revealed the darkest version of its random colour.

The known limitations are that this is not practical to use as a sketchpad. This is purely a demonstrative and experimental tool to showcase my skills in functions, events, and javascript logic. This tool is not meant to be used on mobile, and therefore full functionality is only gauranteed on desktop and laptop devices. This project mainly tested my thinking as a programmer. It has served its purpose, and I will not be revisiting this project again, unless to update the README. No coding changes will be done.
