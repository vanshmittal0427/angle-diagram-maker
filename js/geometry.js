// Math.sin and Math.cos use radians, not degrees
function toRadians(degrees) {
  let radians = degrees * Math.PI / 180;
  return radians;
}

// start at a point and move a distance in a direction
// angle 0 means right, angle 90 means up
function pointAt(start, angle, distance) {
  let x = start.x + distance * Math.cos(toRadians(angle));
  let y = start.y + distance * Math.sin(toRadians(angle));
  return { x: x, y: y };
}

// find the 3 corners of a triangle from its 3 angles
function trianglePoints(angleA, angleB, angleC) {
  let baseLength = 300;

  // law of sines gives the length of side AC
  let sideAC = baseLength * Math.sin(toRadians(angleB)) / Math.sin(toRadians(angleC));

  // a is at the start and b is straight to the right, so the bottom is flat
  let pointA = { x: 0, y: 0 };
  let pointB = { x: baseLength, y: 0 };

  // c is found by going from a at angle A for the length of side AC
  let pointC = pointAt(pointA, angleA, sideAC);

  return { a: pointA, b: pointB, c: pointC };
}

// find the value of x so the diagram can be drawn to scale
// values is what the user typed, like ["40", "75", "x"]
// total is what all the angles add up to, like 180
// throw stops the function and sends the message to the catch in app.js
function solveForUnknown(values, total) {
  let unknownIndex = -1;
  let unknownCount = 0;
  let knownSum = 0;

  // check every box, find x, and add up the other angles
  for (let i = 0; i < values.length; i++) {
    let value = values[i];

    if (value === "") {
      throw new Error("Fill in every angle. Type x for the unknown one.");
    }

    if (value === "x" || value === "X") {
      unknownIndex = i;
      unknownCount = unknownCount + 1;
    } else {
      let number = Number(value);

      // Number() gives NaN when the text is not a number
      if (isNaN(number)) {
        throw new Error(value + " is not a number.");
      }
      if (number <= 0) {
        throw new Error("Angles have to be bigger than 0.");
      }

      knownSum = knownSum + number;
    }
  }

  if (unknownCount !== 1) {
    throw new Error("Exactly one angle should be x. You have " + unknownCount + ".");
  }

  if (knownSum >= total) {
    throw new Error("The known angles add up to " + knownSum + "°. They need to add up to less than " + total + "° so x has room.");
  }

  // make a list of real numbers, with x replaced by its value
  let angles = [];
  for (let i = 0; i < values.length; i++) {
    if (i === unknownIndex) {
      angles.push(total - knownSum);
    } else {
      angles.push(Number(values[i]));
    }
  }

  return { angles: angles, unknownIndex: unknownIndex };
}
