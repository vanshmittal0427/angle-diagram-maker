let form = document.getElementById("diagram-form");
let diagramBox = document.getElementById("diagram");

// known angles show the number, the unknown angle shows x
function makeLabels(angles, unknownIndex) {
  let labels = [];
  for (let i = 0; i < angles.length; i++) {
    if (i === unknownIndex) {
      labels.push("x");
    } else {
      labels.push(angles[i] + "°");
    }
  }
  return labels;
}

function generateDiagram() {
  let values = [];
  values.push(document.getElementById("angle-1").value.trim());
  values.push(document.getElementById("angle-2").value.trim());
  values.push(document.getElementById("angle-3").value.trim());

  let result = solveForUnknown(values, 180);
  let labels = makeLabels(result.angles, result.unknownIndex);
  diagramBox.innerHTML = triangleSvg(result.angles, labels);
}

function handleGenerate(event) {
  // stop the page from reloading when the form is submitted
  event.preventDefault();
  generateDiagram();
}

form.addEventListener("submit", handleGenerate);
