# Flowly - Landing Page

This is my first task for the Oasis Infobyte web development internship. The goal was to build a static landing page using only HTML and CSS — no JavaScript.

I made a landing page for a fictional productivity app called **Flowly**. Nothing too fancy, just a clean page that covers all the requirements.

---

## How to open it

Just download the folder and open `index.html` in your browser. That's it, no setup needed.

---

## Files

```
WebDev-L1-LandingPage/
├── index.html
├── style.css
└── README.md
```

`index.html` has all the page content and structure, `style.css` handles all the styling.

---

## What's on the page

- **Navbar** — sticks to the top when you scroll, has 3 links and a button
- **Hero section** — the big intro area with a heading, a short description, and a "Try it for Free" button
- **Features section** — 4 cards showing what the product does
- **Testimonials section** — 3 fake reviews from made-up users
- **Footer** — links for product, company, and social media

---

## Colors I used

I kept it simple with a blue and white theme.

- Main blue: `#4a6cf7`
- Darker blue (for hover): `#3a5ce5`
- White background: `#ffffff`
- Light blue-ish background for alternating sections: `#f5f7ff`
- Dark navy for the footer: `#1a1a2e`
- Regular text: `#333333`

---

## Font

I used **Poppins** from Google Fonts. I linked it in the `<head>` tag, so it loads automatically as long as you have internet.

Heading sizes are around 32–42px and body text is around 15–17px.

---

## Responsive design

I added a media query for screens smaller than 768px. On mobile:
- the nav links disappear (just the logo stays)
- the hero section stacks vertically instead of side by side
- padding gets reduced so things don't feel too cramped

The feature and testimonial cards use `flex-wrap` so they automatically wrap to the next line on smaller screens without needing extra code.

---

## Task checklist

- [x] Sticky navbar with at least 3 links
- [x] Hero section with headline, subheadline, and CTA button
- [x] At least 2 content sections (Features + Testimonials)
- [x] Footer with contact and social links
- [x] Consistent color palette
- [x] Responsive on mobile
- [x] No overlapping elements
- [x] At least 2 font sizes

---

## What I learned doing this

Honestly the hardest part was getting the hero section to look right on both desktop and mobile. I kept breaking the layout when I tried to make it responsive. Eventually I figured out that `flex-direction: column` inside the media query was what I was missing.

I also didn't realize how important `box-sizing: border-box` is until my padding kept messing up the card widths. Adding that to `*` at the top fixed a lot of headaches.

The sticky navbar was actually easier than I expected — just `position: sticky` and `top: 0` and it works.

---

*Oasis Infobyte Web Development Internship — Task 1*
