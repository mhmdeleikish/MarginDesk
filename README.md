# MarginDesk

Estimate monthly profit, break-even volume and unit economics for a distribution business.

![Example screen](preview.png)

## Run locally

Download and extract this repository. Open `index.html` in a modern browser. No build step, server, API key or internet connection is needed. Inputs stay in the current tab.

## Worked example

With a JOD 21 sale, 15.500 purchase and 0.750 delivery cost, each unit contributes 4.750 toward fixed costs. At 80 units and JOD 180 overhead, the model yields JOD 200.000 profit. Break-even requires 38 units.

Amounts are calculated in integer fils. The model assumes constant unit prices and full collection. The CSV compares volumes, with amounts in JOD. All defaults are fictional examples.

## Implementation

Vanilla JavaScript, semantic HTML and responsive CSS. The UI lives in `index.html`, the calculations and rendering in `app.js`, and the layout in `style.css`.

## Browser tests

With Python 3.10+ installed, run these commands from the project folder.

```sh
python -m pip install playwright
python -m playwright install chromium
python test_app.py
```

The tests use a local file URL and check example results, edge cases and mobile layout. Set the optional `CHROMIUM` environment variable to use an existing Chromium executable.
