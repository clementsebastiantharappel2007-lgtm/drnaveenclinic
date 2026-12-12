# Project memory

## Product intent & audience

- Marketing website for **Dr. Naveen's Dental Centre**, a dental clinic in Talap, Kannur, Kerala (lead dentist: Dr. Naveen Kodoth).
- Mobile-first, frontend-only (React + Vite + Tailwind + React Router). English only; no auth, no database, no booking forms.
- Booking is **phone-only**: "Book Appointment"/call buttons dial `tel:+914972766721`; mobile header has "Call Reception"; desktop shows the number next to call buttons.
- Contact also available via WhatsApp: `https://wa.me/918943401414` (opens in a new tab).
- Six routed pages: Home, About, Services (12 treatments), Our Team, Gallery (grid + lightbox), Contact (map, directions).
- Audience: local patients in Kannur searching for a dentist; SEO page titles/meta descriptions target "dentist in Kannur".
- Content rules: no testimonials/reviews sections, no invented stats, awards, years of experience, prices, or offers. Team placeholders 2–5 use silhouettes with "Dentist name / Qualification / Speciality" labels.
- Verified facts usable in UI: 4.7 rating from 21 Google reviews; hours "Mon–Sat, closes 7 PM"; Dr. Naveen's qualification **MDS**, speciality **Orthodontics and Dentofacial Orthopedics**; second contact number **8943401414** (footer contact column, below primary number).

## Brand personality & voice

- Gentle, calm, trustworthy, professional medical tone.
- Tagline in hero: "Gentle, modern dental care in Kannur".

## Visual design & UX direction

- Palette derived from the clinic's logo: bright clinic blue for buttons/links/icons/active nav; deep blue for headings, footer, dark sections; light cyan section backgrounds; blue-tinted shadows and geometric dot pattern.
- Browser accent color and favicon use the supplied logo; logo (with whitespace around the mark) is visually cropped within the header slot.
- Typography: modern sans-serif, large readable headings, generous white space.
- Components: rounded cards, soft shadows, lucide-react line icons; fade-in on scroll via a scroll-reveal hook.
- Floating contact cluster, fixed bottom-right, visible while scrolling: vertically stacked circular buttons with small gap — WhatsApp button on top (green `#25D366`, white WhatsApp icon, links to wa.me in a new tab) above the existing blue call button; same size, shape, and shadow. Sized for easy mobile tapping. Footer has extra bottom padding so the buttons don't cover footer links (e.g. "Contact") on mobile.
- Decorative language: subtle dot pattern + circular shapes, inspired by clinic's textured wall and round ceiling lights.
- Patterns: single data file `src/data/clinic.ts`; labelled image placeholders/stock photos designed for easy swap; `@/` imports; SEO helper sets per-page titles/descriptions.
- Accessibility: lightbox keyboard-navigable, semantic tappable phone links.
- Footer phone numbers: consistent icon/font/styling; secondary number is a `tel:` link with a green WhatsApp icon beside it (opens in a new tab); hours line sits below both numbers.

## Decisions, constraints & rationale

- All editable content centralized in `src/data/clinic.ts` so clinic staff can update details without touching components.
- Site-wide palette re-themed to match the logo (bright blue / deep blue / cyan) via theme config rather than per-component restyling.
- Logo integrated in header without altering the asset file; cropping handled in layout.
- Floating WhatsApp button styled to match the call button exactly (size/shape/shadow) with only color/icon/link differing; call button left untouched per user request.
- Gallery photos are clean stock dental images as stand-ins for the clinic's own photos.
- Build, type check, and lint pass cleanly on completion.

## Open questions & assumptions

- Real clinic photos not yet provided — stock placeholders in hero, gallery, team, and about sections need replacement.
- Four team members are placeholders pending real names, qualifications, and specialities.
- FAQ content lives in the data file; may need clinic review/approval.
- Assumed Google Maps embed searching "Dr. Naveen's Dental Centre Talap Kannur" is acceptable vs. a pinned embed URL.
- Logo may also be wanted in the footer or other brand spots — only favicon/header confirmed so far.
- Exact logo hex values inferred visually; may need fine-tuning if the clinic supplies brand guidelines.
- WhatsApp number assumed to be the clinic's active business WhatsApp; confirm it's monitored.