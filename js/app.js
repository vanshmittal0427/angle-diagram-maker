let form = document.getElementById("diagram-form");
let typeSelect = document.getElementById("diagram-type");
let thirdAngleLabel = document.getElementById("angle-3-label");
let diagramBox = document.getElementById("diagram");
let errorText = document.getElementById("error");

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

// angle pairs only need 2 boxes, so hide the 3rd box for them
function updateInputs() {
  if (typeSelect.value === "triangle") {
    thirdAngleLabel.hidden = false;
  } else {
    thirdAngleLabel.hidden = true;
  }
}

function generateDiagram() {
  let type = typeSelect.value;

  // complementary angles add to 90, the others add to 180
  let total = 180;
  if (type === "complementary") {
    total = 90;
  }

  let values = [];
  values.push(document.getElementById("angle-1").value.trim());
  values.push(document.getElementById("angle-2").value.trim());
  if (type === "triangle") {
    values.push(document.getElementById("angle-3").value.trim());
  }

  // try runs the code, catch runs if solveForUnknown throws an error
  try {
    let result = solveForUnknown(values, total);
    let labels = makeLabels(result.angles, result.unknownIndex);

    if (type === "triangle") {
      diagramBox.innerHTML = triangleSvg(result.angles, labels);
    } else {
      diagramBox.innerHTML = anglePairSvg(result.angles, labels);
    }

    errorText.textContent = "";
  } catch (error) {
    // clear the old diagram so it does not look like it matches the new numbers
    diagramBox.innerHTML = "";
    errorText.textContent = error.message;
  }
}

function handleGenerate(event) {
  // stop the page from reloading when the form is submitted
  event.preventDefault();
  generateDiagram();
}

typeSelect.addEventListener("change", updateInputs);
form.addEventListener("submit", handleGenerate);
updateInputs();
