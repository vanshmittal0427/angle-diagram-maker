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
