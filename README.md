# Feedback Card UI Upgrade

A complete, responsive reconstruction of the **FEEDBACK CARD UI UPGRADE** shown in the supplied 12.83-second video.

## UI recreated from the video
- Heading: **FEEDBACK CARD UI UPGRADE**
- Subtitle: **HTML | CSS | JS**
- **Basic Feedback Card**: chat icon, “Give Your Feedback”, supporting text, three rating choices (Great!, It's okay, Not good), suggestion textarea, blue Submit Feedback button, and feedback confirmation area.
- **Premium Feedback Card**: purple/blue gradient sparkle icon, “Give Us Your Feedback”, three rating choices, “Share Your Suggestions”, textarea with 250-character counter, gradient Send Feedback button, and validation/status message.
- HTML, CSS and JavaScript code preview panels.

## Interactions implemented
- Select one of three ratings in each card.
- Selected rating is visually highlighted and exposed via `aria-pressed`.
- Submit without a rating displays “Please select a rating first.”
- Submit after selecting a rating displays a success confirmation.
- Premium suggestion field updates the live 250-character counter.
- Basic and Premium cards maintain independent selection and submission state.
- Keyboard-accessible native buttons and form controls.

## Run locally
No dependencies or build step required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project structure
```text
feedback-card-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity
The code panels are visible in the video, but their small text is not legible enough to transcribe every original line reliably. This project reconstructs the visible designs and working interactions; it is not a byte-for-byte extraction of the original source. Feedback is demonstrated locally in the browser; no server/API persistence is configured.
