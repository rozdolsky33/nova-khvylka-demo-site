# Нова Хвилька — school platform demo (static mockup)

A clickable, static demo of the proposed school platform for **Нова Хвилька** and the **Шкільна Рада** network.
Ukrainian and English (switch with **UA / EN** in the top bar). No server, no database, no real payments:
all data is made up and lives in `assets/data.js`.

## Pages

| Page | File | What it shows |
| --- | --- | --- |
| School website | `index.html` | Branded homepage, quick links for parents, news, events, donations |
| News | `news.html` | News list with topic filter |
| Registration | `register.html` | 4-step family registration for 2027–2028: parents, children, consents/waiver, payment plan |
| Parent portal | `portal.html` | Family balance, pay the next installment, homework, payment history |
| Admin · Payments | `admin/payments.html` | Who paid: totals, filters (paid / partial / unpaid / overdue), search, reminders |
| Admin · Registrations | `admin/registrations.html` | Review and approve registrations, students by grade |
| Admin · News & photos | `admin/content.html` | Volunteer-friendly editor; "Publish" adds a post (until reload) |
| Admin · Users & roles | `admin/roles.html` | RBAC permission matrix, staff accounts, audit log |
| Шкільна Рада | `rada.html` | Network dashboard: totals only, region filter, registration season |
| Pricing | `pricing.html` | Start $0 / Plus $49 / Pro $149, council license |

The dark **DEMO** bar on every page links all screens together.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

## Publish on GitHub Pages (GitHub Actions)

1. Create a new GitHub repository and push the contents of this folder to the `main` branch
   (the `.github` folder must be at the repository root).
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push again (or run the workflow from the **Actions** tab). The workflow
   `.github/workflows/pages.yml` publishes the site, and the link appears in the run summary,
   usually `https://<your-user>.github.io/<repo-name>/`.

## Notes

- Everything is plain HTML, CSS and JavaScript. Fonts load from Google Fonts.
- Prices, names, numbers and schools are placeholders for discussion.
- The real product would use a database, logins and Stripe; this demo only shows the look and the flow.
