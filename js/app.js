let form = document.getElementById("diagram-form");
let typeSelect = document.getElementById("diagram-type");
let thirdAngleLabel = document.getElementById("angle-3-label");
let diagramBox = document.getElementById("diagram");
let errorText = document.getElementById("error");
let downloadButton = document.getElementById("download");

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
    downloadButton.disabled = false;
  } catch (error) {
    // clear the old diagram so it does not look like it matches the new numbers
    diagramBox.innerHTML = "";
    errorText.textContent = error.message;
    downloadButton.disabled = true;
  }
}

function handleGenerate(event) {
  // stop the page from reloading when the form is submitted
  event.preventDefault();
  generateDiagram();
}

// the diagram is already svg text, so downloading just saves that text as a file
function handleDownload() {
  let svgText = diagramBox.innerHTML;

  // a blob is a file stored in the browser's memory
  let file = new Blob([svgText], { type: "image/svg+xml" });

  // make a hidden link to the file and click it to start the download
  let link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = typeSelect.value + "-diagram.svg";
  link.click();

  // free up the memory used by the file
  URL.revokeObjectURL(link.href);
}

typeSelect.addEventListener("change", updateInputs);
form.addEventListener("submit", handleGenerate);
downloadButton.addEventListener("click", handleDownload);
updateInputs();
