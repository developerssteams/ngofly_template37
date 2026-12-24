# NGO donation website: Indigo and peach (React)

A multi-page NGO donation website built with **React 18 + Vite + React Router**. It is the React version of the PHP template with the same pages, sections and design.

## Run it on your computer

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).

```bash
npm run build     # makes the production files in dist/
npm run preview   # opens the production build locally
```

## Put it on Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New > Project** and import the repository.
3. Vercel detects Vite by itself (Build command `npm run build`, Output directory `dist`). Press **Deploy**.

`vercel.json` is already included so that opening or refreshing an inner page such as `/about` works.

## Where things are

```
index.html                 fonts, page title, description
public/assets/images/      the photos
public/assets/documents/   put the PDF files for the Documents page here
src/config/site.js         NGO name, phone, email, address, registration numbers  <- edit this first
src/App.jsx                the list of pages (routes)
src/components/            Header, Footer, Layout
src/pages/                 one file per page; campaigns/ has one file per campaign
src/sections/home/         the home page sections (Hero, Stats, HowItWorks, FeaturedCampaigns, MonthlyGiving, About, Gallery, Testimonials, Membership, Donors, Newsletter)
src/pages/Home.jsx         the order of the home page sections
src/styles/style.css       all styling: colours and fonts are the variables at the top (:root)
src/lib/behaviours.js      slider, scroll animations, tabs, filters, gift basket, gallery viewer
src/lib/forms.js           what each form does when it is submitted
src/lib/api.js             where the forms are sent
src/context/AuthContext.jsx  donor sign-in state
```

## Pages

`/`, `/about`, `/campaigns`, `/campaigns/<slug>`, `/gallery`, `/documents`, `/contact`, `/membership`, `/login`, `/login/verify`, `/dashboard`, `/donate`, `/privacy-policy`, `/terms-and-conditions`, `/refund-policy`, and a 404 page.

## What is not connected yet

This project is the front end only. There is no server in it, so:

- **Payment gateway**: not connected. The donation summary page (`/donate`) shows the gift and stops there. Add your gateway where the `TODO (payment gateway)` comment is in `src/lib/forms.js`.
- **Donor login**: a demo. No code is sent, any 6 digits are accepted, and the donor is only remembered in the browser. Replace `sendCode()` and `verifyCode()` in `src/context/AuthContext.jsx` with calls to your API.
- **Contact, membership and newsletter forms**: in demo mode they show a message and send nothing. Copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT` to your API or form service to receive them (on Vercel add the same variable under Project Settings > Environment Variables).
- **Dashboard figures, donors, testimonials, statistics**: sample or `[PLACEHOLDER]` values. Replace them with real ones.
- **Policy pages**: template text. Have it checked before going live.
