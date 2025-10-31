# Portfolio – Omar Khraim, MEP Project Manager

A responsive Bootstrap site for showcasing MEP leadership across airports, dams and utilities. Includes a dedicated Projects page.

## Quick Start

- Open `index.html` in your browser.
- Edit text directly in `index.html`.
- Tweak theme in `assets/css/styles.css`.
- Small interactions in `assets/js/main.js`.

## Customize

- Contact details: update the Contact section (Amman, phone, email, LinkedIn).
- Skills: edit bullets to match current focus (MEP, T&C, SAS, leadership, tools).
- Experience: update cards in the Experience section.
- Projects: edit cards in `projects.html` and add new ones as needed.

### Projects page

- Use `projects.html` for the full list with filters.
- Current entries: Velana International Airport, Muscat International Airport, Wadi Dayqah Dams.
- Add per project: title, one image (or gallery later), short description.

## Deployment

Host the folder anywhere (GitHub Pages, Netlify, Vercel, etc.).

## Contact Form Setup

The contact form uses Formspree to forward submissions to your email. To activate it:

1. Sign up for a free account at https://formspree.io/
2. Create a new form and get your form ID (looks like `mxxxxxxx`)
3. In `index.html`, replace `YOUR_FORM_ID` in the form action URL with your actual Formspree form ID
4. Verify your email address (omarkhraim@hotmail.com) when prompted by Formspree

The form will then forward all submissions directly to omarkhraim@hotmail.com.

Alternative: If you prefer not to use Formspree, you can replace the form action with any other form handling service or backend endpoint.
