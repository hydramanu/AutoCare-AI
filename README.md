# AutoCare AI — Phase 1
A Bengaluru workshop concept for drivers comparing routine maintenance costs before contacting a garage.

Open dist/index.html in a modern browser. No installation, keys or server required. For static hosting, serve the dist folder.

## Review walkthrough
1. Choose Periodic service, then Brake inspection. The estimated total should be ₹3,198.
2. Add a car model and preferred future date. Download the enquiry and review it locally.
3. Uncheck every service to disable download. Escape closes the planner.

## Implementation
HTML provides the four page sections and native dialog. CSS uses responsive grids. JavaScript builds cards and checkboxes from the same service list, sums selected prices and exports a text file. Codex assisted with development and the garage illustration was AI-generated.

## Scope
Prices are examples. No live garage, AI diagnosis, messaging, or appointment reservation is connected. Next steps include a contact form, WhatsApp integration and mobile testing.
