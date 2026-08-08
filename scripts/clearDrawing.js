export function clearDrawing(e) {
  e.preventDefault();
  let tile = e.target;
  const tiles = e.target.parentNode.children
  const targetIndex = Array.from(tiles).indexOf(e.target);
  tile.style.backgroundColor = "";
  tile.setAttribute("color", "");
}