# Chartered Accountancy firm website

Next.js (App Router, JavaScript), React, CSS Modules, Framer Motion and Lucide React.

## Run it

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local     # Windows: copy .env.example .env.local
npm run check-images           # confirms every photo URL loads
npm run dev                    # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

## What has and has not been tested

This project was written in an environment without access to the npm registry or the photo host.

| Checked | How |
| --- | --- |
| Layout at 1440, 1280, 1181, 1024, 768, 375 and 320px | Browser preview of the real components and CSS, with stand-ins for Next.js modules; no horizontal overflow |
| Navigation, active states, dropdown, mobile menu, Read More, FAQ, form validation and states | Automated browser tests on that preview (form responses simulated) |
| Contact API: validation, spam checks, rate limit, delivery success and failure | Route handler run in Node against a local test webhook |

**Not yet checked:** `npm install` and `next build`, Framer Motion animations, Next.js image
optimisation, the web fonts, whether the photo URLs load, how the photos look and crop,
and Lighthouse scores. Do these on your first run.

## Before launch

1. **Firm details:** `data/site.js` (name, monogram, address, phone, email, hours, map embed URL).
2. **Statistics:** set `value` to a verified number to enable the count-up.
3. **Team:** `data/content.js`. Add 4:5 portraits in `public/images/team/` and set `photo`.
4. **Services:** `data/services.js`. List only services the firm is authorised and qualified to provide.
5. **Review all copy**, including vision, mission, commitments, industry notes and FAQ answers.
   These were drafted for you and are promises made in the firm's name.
6. **Articles:** `data/articles.js` holds short drafts. A qualified person should verify them, then set
   `status: 'published'` and `publishedAt: 'YYYY-MM-DD'`. Drafts are excluded from the sitemap and marked noindex.
7. **Legal pages:** the three pages are templates. Have them reviewed and complete the bracketed items.
8. **Logo and social image:** `components/ui/Logo.js`, `app/icon.svg`, `public/images/og-image.png`.
9. **Domain:** set `NEXT_PUBLIC_SITE_URL`.
10. **Enquiries:** see below.

### Professional-conduct rules (India)

If the firm is regulated by ICAI, check the site against the current Code of Ethics and website
guidelines (the 13th edition took effect on 1 April 2026). One third-party summary
(https://taxroutine.com/icai-revised-advertising-guidelines/) says client-count claims, slogans and
solicitation such as consultation calls to action are not permitted. This has not been verified
against the official text. In `data/site.js`:

- `features.showStatistics: false` removes the statistics band.
- `features.showConsultationCta: false` removes the consultation buttons. Other contact links
  ("Contact Our Team", "Ask a Question", "Enquire about this service") remain; review them too.

Also review the hero headline and section headings.

## Enquiry form

The form posts to `app/api/contact/route.js`. Until delivery is configured it tells the visitor the
message was **not** sent. In `.env.local` (or your host's settings), set either:

- `CONTACT_WEBHOOK_URL`: receives the enquiry as JSON, or
- `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` (a sender verified in Resend).

Then send a test enquiry. Spam protection is a hidden honeypot field, a minimum completion time and an
in-memory limit of 5 attempts per 10 minutes per address. On serverless hosting, or if spam gets
through, add a shared rate limiter or a CAPTCHA such as Cloudflare Turnstile. The limit relies on the
`x-forwarded-for` header, so your host or proxy must set it.

## CMS integration

Replace the bodies of `getArticles()` and `getArticle()` in `lib/insights.js`, keeping the same
return shape. Add remote image hosts to `next.config.js`. Add `export const revalidate = 3600;`
to the pages that show articles if content should refresh without a rebuild.

## Photography

Unsplash photos under the Unsplash License (https://unsplash.com/license), listed in `data/images.js`.
They are illustrative stock, not your office or staff; replacing them with commissioned photography is
recommended. Team portraits are deliberately left as placeholders.

| Used for | Photographer |
| --- | --- |
| hero (`photo-1497366811353-6870744d04b2`) | Nastuh Abootalebi |
| about (`photo-1542744173-8e7e53415bb0`) | Campaign Creators |
| accounting (`photo-1554224155-6726b3ff858f`) | Kelly Sikkema |
| advisory (`photo-1758873271772-6bbc792c1514`) | Vitaly Gariev |
| compliance (`photo-1450101499163-c8848c66ca85`) | Scott Graham |
| why (`photo-1497366754035-f200968a6e72`) | Nastuh Abootalebi |
| gst (`photo-1583521214690-73421a1829a9`) | Wesley Tingey |
| incomeTax (`photo-1709880945165-d2208c6ad2ec`) | Jakub Żerdzicki |
| companyCompliance (`photo-1521791055366-0d553872125f`) | Cytonn Photography |
| architecture (`photo-1486406146926-c627a92ad1ab`) | Sean Pollock |

## Folder structure

```
ca-website/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.js
│   ├── disclaimer/
│   │   └── page.js
│   ├── insights/
│   │   ├── [slug]/
│   │   │   ├── article.module.css
│   │   │   └── page.js
│   │   ├── insights.module.css
│   │   └── page.js
│   ├── privacy-policy/
│   │   └── page.js
│   ├── services/
│   │   ├── [slug]/
│   │   │   ├── page.js
│   │   │   └── service.module.css
│   │   ├── page.js
│   │   └── services.module.css
│   ├── terms-and-conditions/
│   │   └── page.js
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.js
│   ├── not-found.js
│   ├── page.js
│   ├── robots.js
│   └── sitemap.js
├── components/
│   ├── About/
│   │   ├── About.js
│   │   └── About.module.css
│   ├── Commitment/
│   │   ├── Commitment.js
│   │   └── Commitment.module.css
│   ├── Contact/
│   │   ├── Contact.js
│   │   ├── Contact.module.css
│   │   ├── ContactForm.js
│   │   ├── ContactForm.module.css
│   │   ├── FormField.js
│   │   └── MapPanel.js
│   ├── CTA/
│   │   ├── CTA.js
│   │   └── CTA.module.css
│   ├── FAQ/
│   │   ├── Accordion.js
│   │   ├── Accordion.module.css
│   │   ├── FAQ.js
│   │   └── FAQ.module.css
│   ├── Footer/
│   │   ├── Footer.js
│   │   └── Footer.module.css
│   ├── Header/
│   │   ├── Header.js
│   │   ├── Header.module.css
│   │   ├── MobileMenu.js
│   │   ├── MobileMenu.module.css
│   │   ├── ServicesDropdown.js
│   │   └── useActiveSection.js
│   ├── Hero/
│   │   ├── Hero.js
│   │   └── Hero.module.css
│   ├── Industries/
│   │   ├── Industries.js
│   │   └── Industries.module.css
│   ├── Insights/
│   │   ├── ArticleCard.js
│   │   ├── ArticleCard.module.css
│   │   ├── Insights.js
│   │   ├── Insights.module.css
│   │   └── InsightsList.js
│   ├── LegalPage/
│   │   ├── LegalPage.js
│   │   └── LegalPage.module.css
│   ├── PageHero/
│   │   ├── PageHero.js
│   │   └── PageHero.module.css
│   ├── Process/
│   │   ├── Process.js
│   │   └── Process.module.css
│   ├── Services/
│   │   ├── ServiceBlock.js
│   │   ├── ServiceBlock.module.css
│   │   ├── Services.js
│   │   └── Services.module.css
│   ├── Statistics/
│   │   ├── Counter.js
│   │   ├── Statistics.js
│   │   └── Statistics.module.css
│   ├── Team/
│   │   ├── Team.js
│   │   └── Team.module.css
│   ├── ui/
│   │   ├── Button.js
│   │   ├── Button.module.css
│   │   ├── Icon.js
│   │   ├── Logo.js
│   │   ├── Logo.module.css
│   │   ├── ParallaxImage.js
│   │   ├── ParallaxImage.module.css
│   │   ├── Reveal.js
│   │   └── SectionLink.js
│   ├── WhyChooseUs/
│   │   ├── WhyChooseUs.js
│   │   └── WhyChooseUs.module.css
│   └── Providers.js
├── data/
│   ├── articles.js
│   ├── content.js
│   ├── images.js
│   ├── services.js
│   └── site.js
├── lib/
│   ├── insights.js
│   ├── motion.js
│   └── validation.js
├── public/
│   └── images/
│       └── og-image.png
├── scripts/
│   └── check-images.mjs
├── .env.example
├── .gitignore
├── jsconfig.json
├── next.config.js
├── package.json
└── README.md
```
