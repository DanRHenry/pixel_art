export function colorActiveFrame(activeFrame, framesSection) {
  for (let i = 0; i < Array.from(framesSection.children).length; i++) {
    if (i === activeFrame) {
      framesSection.children[i].style.backgroundColor = "blue";
    } else {
      framesSection.children[i].style.backgroundColor = "white";
    }
  }
}