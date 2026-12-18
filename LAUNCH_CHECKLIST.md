# OmniIntelli — Sitemap & Pre-Launch Placeholder Checklist

## 1. Sitemap & Bilingual URL Structure (EN primary, DE secondary)

English canonical routes work at root (`/`) and explicitly under `/en/...`; German routes live under `/de/...`.
All ESDST School training links route externally to `https://esdst.eu` (`↗`). Forms 8 and 9 are intentionally omitted from this standalone OmniIntelli website.

| Section | English Path | German Path | Key Elements & Forms |
|---|---|---|---|
| Home | `/` (and `/en`) | `/de` | 8 sections: Hero, 3 Pillars + ESDST School link, Expertise, Industries, Why OmniIntelli, Featured Work, Latest Insights, Final CTA |
| Human Factors & Research | `/human-factors-research` | `/de/human-factors-research` | 3 service sections + EU funding acknowledgement, 6 focus areas, 4 steps, Forms 2, 3 & 4 |
| Reports Sub-page | `/human-factors-research/reports` | `/de/human-factors-research/reports` | Gated industry report downloads (Form 3) |
| Products Index | `/products` | `/de/products` | 5 categories, Demo request (Form 5) & client area link |
| Product Detail | `/products/[slug]` | `/de/products/[slug]` | Problem, features, audience, integrations, security, pricing, media frame, pre-selected Form 5 |
| Product Support | `/products/support` | `/de/products/support` | Client area Form 6 (1 working day SLA) |
| Services Index | `/services` | `/de/services` | 6 service lines, 4 steps, 4 engagement models, Form 7 |
| Service Detail | `/services/[slug]` | `/de/services/[slug]` | Deliverables, linked products, pre-selected Form 7 |
| Our Experts | `/experts` | `/de/experts` | Domain-grouped approved network experts (separate from core team; hidden unless signed & approved) |
| Expert Profile | `/experts/[slug]` | `/de/experts/[slug]` | Annex A bio, 3–5 projects, achievements, publications, OmniIntelli contact only (Forms 1 / 7) |
| Careers | `/careers` | `/de/careers` | Talent solutions (Form 10), Expert Network (Form 11), Open roles & Open application (Form 12) |
| Expertise Index & Detail | `/expertise`, `/expertise/[slug]` | `/de/expertise`, `/de/expertise/[slug]` | 6 expertise pages + Human Factors cross-link |
| Industries Index & Detail | `/industries`, `/industries/[slug]` | `/de/industries`, `/de/industries/[slug]` | 7 industry pages with challenges, help, case study, experts, ESDST link & pre-filled Form 7 |
| About Us | `/about` | `/de/about` | Positioning, Mission/Vision, 4-step approach, Core team grid, 5 Values, Partner logos, Contact block |
| Insights Hub & Article | `/insights`, `/insights/[slug]` | `/de/insights`, `/de/insights/[slug]` | Filterable reports, articles, EU project news, case studies |
| Contact | `/contact` | `/de/contact` | Office address, email, phone, GDPR-safe map placeholder, Form 1 |
| Legal Pages | `/legal/impressum`, `/legal/privacy`, `/legal/cookies`, `/legal/terms`, `/legal/accessibility` | `/de/legal/...` | German company legal templates & interactive cookie category settings |
| CMS & CRM Console | `/admin` | — | Bilingual CMS editor, swappable taglines, 6-step Expert approval gate, CRM & isolated HR Vault |

---

## 2. Placeholders Requiring Real Content Before Launch

1. **Company Name, Trademark & Domain**: Confirm final company name, run DPMA / EUIPO trademark checks, and confirm `omniintelli.ai` vs `omni-intelli.com`.
2. **Official Contact Details & Legal Registration**: Replace `[Street & Number TBC]`, `[Phone TBC]`, commercial register (`Amtsgericht / HRB`), VAT ID (`USt-IdNr.`), Managing Director(s), and Data Protection Officer in CMS & Impressum.
3. **Product Names & Visuals**: Replace the five `[Placeholder Name]` product titles, pricing tiers, and wireframe preview visuals with confirmed product branding and UI screenshots/videos.
4. **Verified Numbers**: Replace `[Real figure TBC]` slots in the Home "Why OmniIntelli" proof points with real figures once confirmed.
5. **Core Team & Partner Logos**: Add real names, bios, and professional photos for Core Team on About Us, and confirm partner logos (universities, EU consortia, technology partners, associations).
6. **Expert Network Onboarding**: Replace placeholder expert profiles only after each expert completes all 6 onboarding steps (signed agreement, official email, Annex A form, and written profile approval).
7. **Case Studies, Quotes & EU Grants**: Replace `[Placeholder Case Study]`, `[Client quote placeholder]`, and `[Grant Agreement No. TBC]` with approved client names, empirical outcomes, and official grant numbers.
8. **Legal Review**: Have German legal counsel review Impressum (§ 5 DDG), GDPR Privacy Policy (Art. 13/14 DSGVO), Terms of Use, and the Accessibility Statement (WCAG 2.1 AA / BFSG).
9. **Production Infrastructure**: Configure `NEXT_PUBLIC_SITE_URL`, `ADMIN_ACCESS_KEY`, and SMTP environment variables (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`) in deployment secrets.
