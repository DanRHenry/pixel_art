import { setColorFromPalate } from "./setColorFromPalate.js";
export function updateGridDisplay(activeFrame, gridObject, grid) {
  const tiles = grid.children;
  const activeGridInformation = gridObject[activeFrame];

  for (let i = 0; i < tiles.length; i++) {
    tiles[i].removeAttribute("color");
    tiles[i].style.backgroundColor = "";
  }

  if (activeGridInformation) {
    for (let i = 0; i < activeGridInformation.length; i++) {
      tiles[activeGridInformation[i].index].setAttribute(
        "color",
        activeGridInformation[i].color,
      );
    }
  }
  setColorFromPalate(grid, gridObject.palate);
}