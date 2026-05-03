# Coates Settlement Operations — Demo Portals

Two interconnected portals for carrier settlement & invoice reconciliation, built as a single static site.

## Structure
```
/index.html                  ← landing page (choose a portal)
/settlements/index.html      ← Settlements portal
/invoice-recon/index.html    ← Carrier Payables (invoice reconciliation)
```

## Deploy on GitHub Pages
1. Create a new repo, upload the entire folder structure (preserve subfolders)
2. Settings → Pages → Source: `main` branch / root
3. Visit `https://<user>.github.io/<repo>/`

## Cross-portal navigation
- Landing page links to both portals
- Each portal's topbar has a link to the other ("Carrier Payables ↗" / "Settlements ↗")
- Dickies invoice line items in Carrier Payables deep-link to matching trips in Settlements

## Data
Same Australian operations dataset shared across both portals — Dickies Transport, Coastwide Towing, Red Hot Transit, Toll, Linfox, StarTrack, Australia Post and others. The Dickies invoice (`DTG08115`) reconciles against the actual trip IDs that exist in Settlements (`DD25660103-LAMB`, `DD25662590-LAMB`, `DD25668818-LAMB`, `DD25665601-LAMB`, `DD25662375-MAIT`).

Built with React 18 + Babel standalone — no build step required.
