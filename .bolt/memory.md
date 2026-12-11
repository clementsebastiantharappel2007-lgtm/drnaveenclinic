# Project memory

## Product intent & audience

- Marketing website for **Dr. Naveen's Dental Centre**, a dental clinic in Talap, Kannur, Kerala (lead dentist: Dr. Naveen Kodoth).
- Mobile-first, frontend-only (React + Vite + Tailwind + React Router). English only; no auth, no database, no booking forms.
- Booking is **phone-only**: every "Book Appointment"/call button dials `tel:+914972766721`; floating round call button on all pages; mobile header has "Call Reception"; desktop shows the number next to call buttons.
- Six routed pages: Home, About, Services (12 treatments), Our Team, Gallery (grid + lightbox), Contact (map, directions).
- Audience: local patients in Kannur searching for a dentist; SEO page titles/meta descriptions target "dentist in Kannur".
- Content rules: no testimonials/reviews sections, no invented stats, awards, years of experience, prices, offers, or doctor qualifications. Team placeholders 2–5 use silhouettes with "Dentist name / Qualification / Speciality" labels.

## Brand personality & voice

- Gentle, calm, trustworthy, professional medical tone.
- Tagline in hero: "Gentle, modern dental care in Kannur".
- Verified facts used in UI: rating 4.7 from 21 Google reviews; hours "Mon–Sat, closes 7 PM".

## Visual design & UX direction

- Palette is now derived from the clinic's logo (updated from earlier teal/beige): bright clinic blue for buttons, links, icons, active nav; deep blue for headings, footer, dark sections; light cyan section backgrounds replacing mint/beige; blue-tinted shadows and geometric dot pattern.
- Browser accent color and favicon use the supplied logo.
- Typography: modern sans-serif, large readable headings, generous white space.
- Components: rounded cards, soft shadows, simple line icons (lucide-react); fade-in on scroll via a scroll-reveal hook.
- Decorative language: subtle geometric (dot) pattern + circular shapes, inspired by clinic's textured wall and round ceiling lights.
- Header uses the clinic's supplied logo; the asset has whitespace around the mark, so it's visually cropped within the header slot for mobile/desktop readability.
- Patterns established: single data file `src/data/clinic.ts`; labelled image placeholders/stock photos designed for easy swap; `@/` imports; SEO helper sets per-page titles/descriptions.
- Accessibility: lightbox keyboard-navigable (arrow keys + buttons), semantic tappable phone links.

## Decisions, constraints & rationale

- All editable content centralized in `src/data/clinic.ts` so clinic staff can update details without touching components.
- Site-wide palette re-themed to match the logo (bright blue / deep blue / cyan) while preserving contrast and the existing layout; theme config updated rather than restyling component by component.
- Logo integrated in header without altering the asset file; cropping handled in layout.
- Gallery photos are clean stock dental images as stand-ins for the clinic's own photos.
- Build, type check, and lint pass cleanly on completion.

## Open questions & assumptions

- Real clinic photos not yet provided — stock placeholders in hero, gallery, team, and about sections need replacement (logo asset now supplied and also used as favicon).
- Four team members are placeholders pending real names, qualifications, and specialities.
- FAQ content lives in the data file; may need clinic review/approval.
- Assumed Google Maps embed searching "Dr. Naveen's Dental Centre Talap Kannur" is acceptable vs. a pinned embed URL.
- Logo may also be wanted in the footer or other brand spots — only favicon/header confirmed so far.
- Exact logo hex values inferred visually; may need fine-tuning if the clinic supplies brand guidelines.