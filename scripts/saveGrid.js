export async function saveGrid(object) {
  const blob = new Blob([JSON.stringify(object)], {
    type: "application/json",
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "file.json";
  a.hidden = true;
  document.body.appendChild(a);
  a.innerHTML = "bla blob";
  a.click();
}