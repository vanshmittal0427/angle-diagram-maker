const ARC_RADIUS = 35;
const LABEL_DISTANCE = 55;
const MAX_LABEL_DISTANCE = 95;
const PADDING = 50;

// svg y goes down but math y goes up, so flip y
function toSvgPoint(point) {
  return { x: point.x, y: -point.y };
}

// a straight line between two points
function lineSvg(start, end) {
  let a = toSvgPoint(start);
  let b = toSvgPoint(end);
  return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="black" stroke-width="3" />`;
}

// the curve that marks an angle
// it starts at startAngle and turns counterclockwise by size degrees
function arcSvg(corner, startAngle, size, radius) {
  let start = toSvgPoint(pointAt(corner, startAngle, radius));
  let end = toSvgPoint(pointAt(corner, startAngle + size, radius));

  // A is the svg command for an arc
  // the last 0 is the direction, it is 0 because y is flipped
  return `<path d="M ${start.x} ${start.y} A ${radius} ${radius} 0 0 0 ${end.x} ${end.y}" fill="none" stroke="black" stroke-width="2" />`;
}

// the text for an angle, placed in the middle of the angle
function labelSvg(corner, startAngle, size, text) {
  let middleAngle = startAngle + size / 2;

  // in a thin angle the two sides are close together, so the label touches them
  // moving the label farther out gives it room because the sides spread apart
  let distance = LABEL_DISTANCE;
  let roomNeeded = 14 / Math.sin(toRadians(size / 2));
  if (roomNeeded > distance) {
    distance = roomNeeded;
  }

  // but not too far, or tiny angles push the label across the whole shape
  if (distance > MAX_LABEL_DISTANCE) {
    distance = MAX_LABEL_DISTANCE;
  }

  let spot = toSvgPoint(pointAt(corner, middleAngle, distance));
  return `<text x="${spot.x}" y="${spot.y}" font-size="20" font-family="Arial" text-anchor="middle" dominant-baseline="middle">${text}</text>`;
}

// one angle is an arc plus a label
function angleMarkSvg(corner, startAngle, size, text, radius) {
  let arc = arcSvg(corner, startAngle, size, radius);
  let label = labelSvg(corner, startAngle, size, text);
  return arc + label;
}

// put the shapes inside an svg tag that is sized to fit every point
function wrapSvg(shapes, points) {
  let first = toSvgPoint(points[0]);
  let minX = first.x;
  let maxX = first.x;
  let minY = first.y;
  let maxY = first.y;

  // find the smallest and biggest x and y
  for (let i = 1; i < points.length; i++) {
    let point = toSvgPoint(points[i]);
    if (point.x < minX) {
      minX = point.x;
    }
    if (point.x > maxX) {
      maxX = point.x;
    }
    if (point.y < minY) {
      minY = point.y;
    }
    if (point.y > maxY) {
      maxY = point.y;
    }
  }

  let left = minX - PADDING;
  let top = minY - PADDING;
  let width = (maxX - minX) + PADDING * 2;
  let height = (maxY - minY) + PADDING * 2;

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${left} ${top} ${width} ${height}" width="100%">`;
  svg = svg + `<rect x="${left}" y="${top}" width="${width}" height="${height}" fill="white" />`;
  svg = svg + shapes;
  svg = svg + `</svg>`;
  return svg;
}

// full triangle diagram
function triangleSvg(angles, labels) {
  let angleA = angles[0];
  let angleB = angles[1];
  let angleC = angles[2];

  let points = trianglePoints(angleA, angleB, angleC);
  let a = points.a;
  let b = points.b;
  let c = points.c;

  let shapes = "";
  shapes = shapes + lineSvg(a, b);
  shapes = shapes + lineSvg(b, c);
  shapes = shapes + lineSvg(c, a);

  // at a the bottom side points at 0 degrees
  shapes = shapes + angleMarkSvg(a, 0, angleA, labels[0], ARC_RADIUS);
  // at b the side going to c points at 180 - angleB degrees
  shapes = shapes + angleMarkSvg(b, 180 - angleB, angleB, labels[1], ARC_RADIUS);
  // at c the side going to a points at 180 + angleA degrees
  shapes = shapes + angleMarkSvg(c, 180 + angleA, angleC, labels[2], ARC_RADIUS);

  return wrapSvg(shapes, [a, b, c]);
}

// supplementary and complementary angles use the same drawing
// two outer lines and one line in the middle that splits them
// total 180 makes the outer lines a straight line, total 90 makes an L
function anglePairSvg(angles, labels) {
  let firstAngle = angles[0];
  let secondAngle = angles[1];
  let total = firstAngle + secondAngle;
  let lineLength = 200;

  let corner = { x: 0, y: 0 };
  let rightEnd = pointAt(corner, 0, lineLength);
  let middleEnd = pointAt(corner, firstAngle, lineLength);
  let leftEnd = pointAt(corner, total, lineLength);

  let shapes = "";
  shapes = shapes + lineSvg(corner, rightEnd);
  shapes = shapes + lineSvg(corner, middleEnd);
  shapes = shapes + lineSvg(corner, leftEnd);

  // the two arcs need different sizes or they look like one big arc
  shapes = shapes + angleMarkSvg(corner, 0, firstAngle, labels[0], ARC_RADIUS);
  shapes = shapes + angleMarkSvg(corner, firstAngle, secondAngle, labels[1], ARC_RADIUS + 12);

  return wrapSvg(shapes, [corner, rightEnd, middleEnd, leftEnd]);
}
