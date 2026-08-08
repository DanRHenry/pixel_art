export function setActiveColorBackground(color, colorIndex, activePalate, activeIndexDisplay) {
  activePalate.style.backgroundColor = color;
  activePalate.style.color = color;
  activePalate.setAttribute("colorIndex", colorIndex);
  activeIndexDisplay.innerText = colorIndex;
}