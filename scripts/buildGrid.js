import { palate } from "./palate.js";
import { createColorPickerSection } from "./createColorPickerSection.js";
import { updateGridDisplay } from "./updateGridDisplay.js";
import { setColorFromPalate } from "./setColorFromPalate.js";
import { colorActiveFrame } from "./colorActiveFrame.js";
import { clearDrawing } from "./clearDrawing.js";
import { saveGrid } from "./saveGrid.js";
import { loadGrid } from "./loadGrid.js";

export function buildGrid(parentNode, gridHeight, gridWidth) {
  let activeFrame = 0;
  let gridObject = { palate: palate };
  let animationSpeed = 500;
  let frames = [];
  const grid = document.createElement("div");
  grid.id = "grid";
  grid.style.gridTemplateColumns = `repeat(${gridWidth}, 1fr)`;
  grid.style.gridTemplateRows = `repeat(${gridHeight}, 1fr)`;

  parentNode.append(grid);
  const { palateColorsSection, activeIndexDisplay } = createColorPickerSection(
    grid,
    gridObject,
  );

  parentNode.append(palateColorsSection);

  const framesSection = document.createElement("div");
  framesSection.id = "framesSection";

  const activeFrameDisplay = document.createElement("div");
  activeFrameDisplay.id = "activeFrameDisplay";

  for (let i = 0; i < 5; i++) {
    const frame = document.createElement("div");
    if (i === 0) {
      frame.style.backgroundColor = "blue";
    }
    frame.id = `frame_${i}`;
    frames.push(`frame_${i}`);
    framesSection.append(frame);
    frame.addEventListener("click", () => {
      activeFrame = i;
      activeFrameDisplay.innerText = i;
      colorActiveFrame(activeFrame, framesSection);
      updateGridDisplay(activeFrame, gridObject, grid);
    });
  }

  const playBtn = document.createElement("button");
  playBtn.id = "playBtn";
  playBtn.innerText = "Play";
  playBtn.addEventListener("click", handlePlay);

  function handlePlay() {
    playBtn.innerText = "Pause";
    playBtn.removeEventListener("click", handlePlay);
    playBtn.addEventListener("click", handlePause);

    const intervalID = setInterval(() => {
      activeFrameDisplay.innerText = activeFrame;
      colorActiveFrame(activeFrame, framesSection);
      updateGridDisplay(activeFrame, gridObject, grid);

      activeFrame += 1;
      if (activeFrame >= frames.length) {
        activeFrame = 0;
      }
    }, animationSpeed);

    function handlePause() {
      clearInterval(intervalID);
      playBtn.innerText = "Play";
      playBtn.removeEventListener("click", handlePause);
      playBtn.addEventListener("click", handlePlay);
    }
  }

  const saveBtn = document.createElement("button");
  saveBtn.id = "saveBtn"; // is this necessary? could be a problem
  saveBtn.innerText = "Save";
  saveBtn.addEventListener("click", handleSave);

  const loadBtn = document.createElement("button");
  loadBtn.id = "loadBtn;"; // is this necessary? could be a problem
  loadBtn.innerText = "Load";
  loadBtn.addEventListener("click", handleLoad);

  const copyPreviousFrameBtn = document.createElement("button");
  copyPreviousFrameBtn.id = "copyPreviousFrameBtn";
  copyPreviousFrameBtn.innerText = "Copy <-";
  copyPreviousFrameBtn.addEventListener("click", () => {
    let prevFrame;
    const frames = Array.from(
      document.querySelector("#framesSection").children,
    );
    if (activeFrame === 0) {
      prevFrame = frames.length - 1;
    } else {
      prevFrame = activeFrame - 1;
    }

    gridObject[activeFrame] = gridObject[prevFrame];

    updateGridDisplay(activeFrame, gridObject, grid);
  });

  const speedIncreaseBtn = document.createElement("button");
  speedIncreaseBtn.innerText = "++";
  speedIncreaseBtn.id = "speedIncreaseBtn";
  speedIncreaseBtn.addEventListener("click", () => {
    if (animationSpeed - 100 > 0) {
      playBtn.click();
      animationSpeed -= 100;
      console.log("animationSpeed: ", animationSpeed);
      console.log("gridObject: ", gridObject);
      console.log("activeFrame: ", activeFrame);
      //todo fix bug where the grid object gets changed when speedIncrease and speedDecrease buttons are clicked
      playBtn.click();
    }
  });

  const speedDecreaseBtn = document.createElement("button");
  speedDecreaseBtn.innerText = "--";
  speedDecreaseBtn.id = "speedDecreaseBtn";
  speedDecreaseBtn.addEventListener("click", () => {
    if (animationSpeed < 5000) {
      playBtn.click();
      animationSpeed += 100;
      console.log("animationSpeed: ", animationSpeed);
      playBtn.click();
    }
  });

  const controls = document.createElement("div");
  controls.className = "controls";

  const playLine = document.createElement("div");
  playLine.append(playBtn);
  playLine.style.marginTop = "1em";

  const speedLine = document.createElement("div");
  speedLine.append(speedDecreaseBtn, speedIncreaseBtn);
  // speedLine.style.padding = ".5em"
  speedLine.style.display = "flex";
  speedLine.style.flexDirection = "row";
  speedLine.style.gap = "1em";

  controls.append(playLine, speedLine, copyPreviousFrameBtn);

  controls.style.display = "flex";
  controls.style.flexDirection = "column";
  controls.style.gap = ".25em";
  controls.style.textAlign = "center";

  const loadAndSaveSection = document.createElement("div");
  loadAndSaveSection.style.width = "50%";
  loadAndSaveSection.style.display = "flex";
  loadAndSaveSection.style.marginTop = "1rem";
  loadAndSaveSection.style.justifyContent = "space-evenly";
  loadAndSaveSection.append(saveBtn, loadBtn);
  parentNode.append(
    framesSection,
    activeFrameDisplay,
    controls,
    loadAndSaveSection,
  );

  for (let y = 0; y < gridHeight; y++) {
    for (let x = 0; x < gridWidth; x++) {
      const tile = document.createElement("div");
      tile.className = "tiles";
      grid.append(tile);

      tile.addEventListener("mousedown", handleMouseDown);

      tile.addEventListener("mouseup", handleMouseUp);

      if (x === 0 && y === 0) {
        tile.parentNode.addEventListener("mouseleave", handleMouseLeave);
      }
    }
  }
  function draw(e) {
    let tile = e.target;
    const tileIndex = Array.from(tile.parentNode.children).indexOf(tile);
    const tileIndices = [];
    tileIndices.push(tileIndex);

    let color = activeIndexDisplay.innerText || 0;

    if (color === undefined) {
      color = 0;
    }

    for (let tileIndex of tileIndices) {
      if (tile.parentNode.children[tileIndex]) {
        tile.parentNode.children[tileIndex].setAttribute("color", color);
      }
      setColorFromPalate(e.target.parentNode, gridObject.palate);
    }
  }

  function handleMouseLeave(e) {
    let children = e.target.children;
    for (let i = 0; i < children.length; i++) {
      children[i].removeEventListener("mouseover", draw);
    }
  }

  function handleMouseDown(e) {
    {
      e.preventDefault();
      draw(e);
      const tiles = e.target.parentNode.children;
      for (let i = 0; i < tiles.length; i++) {
        tiles[i].addEventListener("mouseover", draw);
        tiles[i].addEventListener("contextmenu", clearDrawing);
      }
    }
  }

  function handleMouseUp(e) {
    let tiles = e.target.parentNode.children;
    for (let i = 0; i < tiles.length; i++) {
      tiles[i].removeEventListener("mouseover", draw);
      tiles[i].removeEventListener("contextmenu", clearDrawing);
    }
    gridObject[activeFrame] = [];

    for (let i = 0; i < tiles.length; i++) {
      if (tiles[i].hasAttribute("color")) {
        if (tiles[i].hasAttribute("color")) {
          gridObject[activeFrame].push({
            index: i,
            color: tiles[i].getAttribute("color"),
          });
        }
      }
    }
  }

  function handleSave(e) {
    saveGrid(gridObject);
  }

  async function handleLoad(e) {
    function updateGridObject(loadedObject) {
      gridObject = loadedObject;
    }
    loadGrid(
      gridObject,
      updateGridDisplay,
      grid,
      updateGridObject,
      setColorFromPalate,
    );
  }
}