### Angle Diagram Maker

A website that makes labeled, to-scale angle diagrams with an unknown x for tests and example problems.

### The Problem

When I tutored at Kumon and Mathnasium, making practice problems took a long time because I had to draw angle diagrams by hand or in Google Drawings, and they were never to scale. This project lets a teacher type in the angles they know, mark the unknown one as x, and get a clean diagram they can download.

### How It Works

1. The teacher picks a diagram type (triangle, supplementary, or complementary) and types the angles, using x for the unknown one.
2. The code checks the input and solves for x. If the input is bad, it shows an error message.
3. The angles are turned into points using sin, cos, and the law of sines.
4. The points are turned into an SVG drawing with lines, arcs, and labels.
5. The diagram is shown on the page and can be downloaded. Answer key mode shows the value of x in red.

![System diagram](docs/system-diagram.png)

Files:

- index.html: the page
- style.css: the styling
- js/geometry.js: the math, input checking, and solving for x
- js/draw.js: turns points into SVG and builds each diagram
- js/app.js: connects the form and buttons to the rest of the code

### Tech Stack

- HTML, CSS, and JavaScript
- SVG for the drawings
- No libraries, no external tools, and no data storage

### Setup

You only need Git and a web browser.

Run git clone https://github.com/vanshmittal0427/angle-diagram-maker.git and then cd angle-diagram-maker

Then open index.html in your browser. You can double click it, or run explorer.exe index.html

### Example

Input: Triangle with 40, 75, and x

Output: a triangle drawn with angles of 40, 75, and 65, with the 65 degree angle labeled x.

![Triangle example](docs/example-triangle.png)

Input: Supplementary with 130 and x, with Answer key checked

Output: a straight line split into 130 and 50, with the 50 shown in red.

![Answer key example](docs/example-answer-key.png)

Input: Triangle with 100, 80, and x

Output: no diagram, and an error saying the known angles already add up to 180.

### Roadmap

- [x] Draw a triangle to scale from its angles
- [x] Type the angles in a form and solve for x
- [x] Supplementary and complementary angles
- [x] Error messages for bad input
- [x] Download as SVG
- [x] Answer key mode
- [ ] Download as PNG
- [ ] More diagram types like vertical angles and parallel lines
- [ ] Better labels for very flat triangles
- [ ] Host it on GitHub Pages

### Demo

[Video walkthrough](https://www.youtube.com/playlist?list=PLQNNiPrD2gx8)
