# LUIS

This workspace includes a simple static website for an electrician. Files added:

- index.html — main page
- styles.css — styling
- script.js — navigation and page interactions

The contact form posts securely through FormSubmit and delivers enquiries to
`konk2006@gmail.com`. The first submitted enquiry triggers an activation email
from FormSubmit; open it and confirm the address once to enable delivery.

To preview locally, run:

```bash
cd /workspaces/LUIS
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

Edit `index.html` to replace the placeholder contact details and name with the electrician's real info.
Luis Electricity
