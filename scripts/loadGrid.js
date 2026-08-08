export async function loadGrid(
  gridObject,
  updateGridDisplay,
  grid,
  updateGridObject,
  setColorFromPalate,
) {
  const input = document.createElement("input");
  input.hidden = true;
  input.type = "file";
  document.body.appendChild(input);
  input.innerHTML = "input";
  input.addEventListener("change", (e) => {
    let file = e.target.files[0];

    if (file.type === "application/json") {
      const reader = new FileReader();
      reader.onload = (e) => {
        let result = JSON.parse(e.target.result);
        const keys = Object.keys(result);
        const loadedObject = {};
        loadedObject.palate = result.palate;
        for (let i = 0; i < keys.length; i++) {
          if (keys[i] != "palate") {
            loadedObject[keys[i]] = result[keys[i]];
          }
          if (keys[i] === "palate") {
            console.log(result[keys[i]]);
            const palateObj = result[keys[i]];

            for (let i = 0; i < Object.keys(palateObj).length; i++) {
              const key = palateObj[Object.keys(palateObj)[i]];
              console.log(key);
            }
          }
        }
        updateGridObject(loadedObject);
        setColorFromPalate(grid, loadedObject.palate);
        updateGridDisplay(0, loadedObject, grid);
      };
      reader.readAsText(file);
    } else {
      console.log("the file is not compatible");
    }
  });
  input.click();
}