export function setColorFromPalate(grid) {
  const tiles = grid.children;
  const gridPalateSection = document.getElementById(
    `${grid.parentNode.id}_palateColorsSection`,
  ).children;

  const child = gridPalateSection[0].childNodes;

  const palate = {
    [0]: `${child[0].value}`,
    [1]: `${child[1].value}`,
    [2]: `${child[2].value}`,
    [3]: `${child[3].value}`,
  };

  for (let i = 0; i < tiles.length; i++) {
    if (tiles[i].hasAttribute("color")) {
      const color = tiles[i].getAttribute("color");
      tiles[i].style.backgroundColor = palate[color];
    }
  }
}