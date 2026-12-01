# Angle Diagram Maker

A website that lets teachers make labeled, to-scale angle diagrams with an unknown "x" for tests and example problems.

## The Problem

Math teachers and tutors spend a lot of time drawing angle diagrams by hand or fighting with tools like Google Drawings just to make one test question. When I tutored at Kumon and Mathnasium, I saw how long it takes to make a diagram that is labeled correctly and actually drawn to scale. This project makes it quick: type in the angles you know, mark the unknown as x, and download a clean diagram.

## How It Works

1. The teacher picks a diagram type (triangle, supplementary, or complementary) and types the known angles, with `x` for the unknown.
2. `solveForUnknown` checks the input and solves for x, since the diagram has to use the real value to be drawn to scale. Bad input (empty boxes, two x's, angles that add up too high) shows an error message instead.
3. The angles get turned into points with `Math.cos` and `Math.sin` (and the law of sines for triangles).
4. Those points become SVG text: lines for the sides, arcs for the angles, and labels.
5. The SVG is shown on the page and can be downloaded as a `.svg` file. The answer key checkbox swaps the x for the answer in red.

![System diagram](docs/system-diagram.png)

**Files**

| File | What it does |
| --- | --- |
| `index.html` | The page: form, diagram area, download button |
| `style.css` | Layout and styling |
| `js/geometry.js` | Angle-to-point math, input checking, and solving for x |
| `js/draw.js` | Turns points into SVG lines, arcs, and labels, and builds each diagram type |
| `js/app.js` | Connects the form and buttons to everything else |

## Tech Stack

- **Languages:** HTML, CSS, JavaScript (no framework)
- **Drawing:** SVG, written as text by JavaScript. No drawing library.
- **Math:** JavaScript's built-in `Math` object
- **Download:** the browser's `Blob` and `URL.createObjectURL`
- **Data storage:** none. Every diagram is made fresh from the form.
- **Tools:** VS Code, Git/GitHub, Chrome DevTools, draw.io (system diagram)

## Setup

There is nothing to install. You only need Git and a web browser.

```bash
git clone https://github.com/vanshmittal0427/angle-diagram-maker.git
cd angle-diagram-maker
```

Then open `index.html` in your browser. You can double-click it in your file explorer, or run one of these:

```bash
open index.html        # macOS
xdg-open index.html    # Linux
explorer.exe index.html  # Windows / WSL
```

## Example

**Input:** Triangle, Angle 1 = `40`, Angle 2 = `75`, Angle 3 = `x`

**Output:** a triangle drawn with real angles of 40°, 75°, and 65°, with the 65° corner labeled x.

![Triangle example](docs/example-triangle.png)

**Input:** Supplementary, Angle 1 = `130`, Angle 2 = `x`, Answer key checked

**Output:** a straight line split at 130°, with the other angle showing the answer (50°) in red.

![Answer key example](docs/example-answer-key.png)

**Bad input:** Triangle, Angle 1 = `100`, Angle 2 = `80`, Angle 3 = `x`

**Output:** no diagram, and the message "The known angles add up to 180°, but they need to add up to less than 180° so x is left with something."

## Roadmap

**MVP**
- [x] Draw a triangle from its three angles, to scale
- [x] Form input with `x` as the unknown, solved before drawing
- [x] Supplementary and complementary angle pairs
- [x] Input validation with error messages
- [x] Download the diagram as an SVG file

**Schedule features**
- [x] Answer key mode (shows the value of x in red)
- [ ] Download as PNG as well as SVG
- [ ] Vertical angles and parallel lines cut by a transversal
- [ ] Right triangles with side lengths (Pythagorean theorem)
- [ ] Better label placement for very flat triangles (labels can land on the base when one angle is huge)
- [ ] Host it on GitHub Pages so teachers don't need to clone anything

## Demo

[Video walkthrough](https://www.youtube.com/playlist?list=PLQNNiPrD2gx8)
