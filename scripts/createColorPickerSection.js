import { setActiveColorBackground } from "./setActiveColorBackground.js";
import { setColorFromPalate } from "./setColorFromPalate.js";

export function createColorPickerSection(grid, gridObject) {
  const colorPicker = document.createElement("div");
  colorPicker.id = "colorPicker";

  const zeroColorPicker = document.createElement("input");
  zeroColorPicker.setAttribute("type", "color");
  zeroColorPicker.id = "zero";
  zeroColorPicker.name = "zero";
  zeroColorPicker.value = gridObject.palate[0];

  const oneColorPicker = document.createElement("input");
  oneColorPicker.setAttribute("type", "color");
  oneColorPicker.id = "one";
  oneColorPicker.name = "one";
  oneColorPicker.value = gridObject.palate[1];

  const twoColorPicker = document.createElement("input");
  twoColorPicker.setAttribute("type", "color");
  twoColorPicker.id = "two";
  twoColorPicker.name = "two";
  twoColorPicker.value = gridObject.palate[2];

  const threeColorPicker = document.createElement("input");
  threeColorPicker.setAttribute("type", "color");
  threeColorPicker.id = "three";
  threeColorPicker.name = "three";
  threeColorPicker.value = gridObject.palate[3];

  const activePalateLabel = document.createElement("label");
  activePalateLabel.setAttribute("for", "activePalate");
  activePalateLabel.innerText = "Active Color: ";

  const activePalate = document.createElement("div");
  activePalate.id = "activePalate";

  const activeIndexDisplayLabel = document.createElement("label");
  activeIndexDisplayLabel.setAttribute("for", "activeIndexDisplay");
  activeIndexDisplayLabel.innerText = "Color Index: ";

  const activeIndexDisplay = document.createElement("div");
  activeIndexDisplay.id = "activeIndexDisplay";
  activeIndexDisplay.name = "activeIndexDisplay";
  activeIndexDisplay.innerText = "0";

  colorPicker.append(
    zeroColorPicker,
    oneColorPicker,
    twoColorPicker,
    threeColorPicker,
  );
  activePalate.style.backgroundColor = zeroColorPicker.value;
  const palateColorsSection = document.createElement("div");
  palateColorsSection.id = `${grid.parentNode.id}_palateColorsSection`
  palateColorsSection.style.display = "flex"
  palateColorsSection.style.flexDirection = "column"
  palateColorsSection.style.alignItems = "center"
  palateColorsSection.style.justifyContent = "space-between"
  palateColorsSection.style.marginTop = "1rem"
  palateColorsSection.append(
    colorPicker,
    activePalateLabel,
    activePalate,
    activeIndexDisplayLabel,
    activeIndexDisplay,
  );
  
  zeroColorPicker.addEventListener("click", () => {
    gridObject.palate[0] = zeroColorPicker.value;
    setActiveColorBackground(
      zeroColorPicker.value,
      0,
      activePalate,
      activeIndexDisplay,
    );
    setColorFromPalate(grid, gridObject.palate);
  });

  oneColorPicker.addEventListener("click", () => {
    gridObject.palate[1] = oneColorPicker.value;
    setActiveColorBackground(
      oneColorPicker.value,
      1,
      activePalate,
      activeIndexDisplay,
    );
    setColorFromPalate(grid, gridObject.palate);
  });

  twoColorPicker.addEventListener("click", () => {
    gridObject.palate[2] = twoColorPicker.value;
    setActiveColorBackground(
      twoColorPicker.value,
      2,
      activePalate,
      activeIndexDisplay,
    );
    setColorFromPalate(grid, gridObject.palate);
  });

  threeColorPicker.addEventListener("click", () => {
    gridObject.palate[3] = threeColorPicker.value;
    setActiveColorBackground(
      threeColorPicker.value,
      3,
      activePalate,
      activeIndexDisplay,
    );
    setColorFromPalate(grid, gridObject.palate);
  });

  zeroColorPicker.addEventListener("change", () => {
    gridObject.palate[0] = zeroColorPicker.value;
    setActiveColorBackground(gridObject.palate[0], 0, activePalate, activeIndexDisplay);
    setColorFromPalate(grid, gridObject.palate);
  });

  oneColorPicker.addEventListener("change", () => {
    gridObject.palate[1] = oneColorPicker.value;
    setActiveColorBackground(gridObject.palate[1], 1, activePalate, activeIndexDisplay);
    setColorFromPalate(grid, gridObject.palate);
  });

  twoColorPicker.addEventListener("change", () => {
    gridObject.palate[2] = twoColorPicker.value;
    setActiveColorBackground(gridObject.palate[2], 2, activePalate, activeIndexDisplay);
    setColorFromPalate(grid, gridObject.palate);
  });

  threeColorPicker.addEventListener("change", () => {
    gridObject.palate[3] = threeColorPicker.value;
    setActiveColorBackground(gridObject.palate[3], 3, activePalate, activeIndexDisplay);
    setColorFromPalate(grid, gridObject.palate);
  });

  return {
    palateColorsSection: palateColorsSection,
    activeIndexDisplay: activeIndexDisplay,
  };
}
