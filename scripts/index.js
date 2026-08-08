import { buildGrid } from "./buildGrid.js";

const grids = document.getElementById("grids")
const gridOne = document.getElementById("gridOne")
const gridTwo = document.getElementById("gridTwo")
const gridThree = document.getElementById("gridThree")
const gridFour = document.getElementById("gridFour")
const gridArray = [gridOne]

for (let i = 0; i < gridArray.length; i++) {
    buildGrid(gridArray[i], gridArray[i].getAttribute("height"), gridArray[i].getAttribute("width"))
}