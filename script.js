const container = document.querySelector(".container");
const btn = document.querySelector("button");
const colorNums = () => {
  return Math.floor(Math.random() * 256);
};
const randomRGB = () => {
  return `
    rgba(${colorNums()}, ${colorNums()}, ${colorNums()})
    `;
};
const draw = () => {
  const squares = document.querySelectorAll(".container div");

  for (const square of squares) {
    let color = randomRGB();
    square.addEventListener("mouseover", () => {
      square.style.backgroundColor = color;
      if (square.style.opacity <= 0.9) {
        square.style.opacity = +square.style.opacity + 0.1;
      }
    });
  }
};
const createGrid = () => {
  let response = prompt("How many squares per side?");
  if (response === null) {
    return;
  }
  let grid = parseInt(response);
  while (grid > 100 || isNaN(grid)) {
    response = prompt(
      "squares per side cannot exceed 100 and must be a number",
    );
    if (response === null) {
      return;
    }
    grid = parseInt(response);
  }
  if (document.body.contains(document.querySelector(".container div"))) {
    const divs = document.querySelectorAll(".container div");
    for (const div of divs) {
      div.remove();
    }
  }
  const numSides = grid ** 2;
  for (let i = 0; i < numSides; i++) {
    container.appendChild(document.createElement("div"));
  }
  container.style.width = `${grid * 20}px`;
  document.body.style.width = `${grid * 20 + 300}px`;
  draw();
};
btn.addEventListener("click", createGrid);
