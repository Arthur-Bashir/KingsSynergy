# Content Requirements — KingsSynergy Group of Companies

This document lists the information and assets needed to make the website fully specific to the company. The current site deliberately uses only verified information from the development brief. Nothing about history, ownership, licences, projects, clients, achievements or financial performance has been invented.

## Highest priority

1. **Original logo files**
   - The two promotional graphics mentioned in the brief were not present in the repository.
   - Supply the original logo in SVG, plus high-resolution PNG versions for light and dark backgrounds.
   - Replace `assets/img/logo-wordmark.svg` and `assets/img/favicon-mark.svg`. These are temporary typographic monograms, **not** the official crowned-K / lion / globe logo.
   - Update the favicon and Open Graph image (`assets/img/og-image.png`) once the official logo is available.

2. **Official photography**
   - Provide licensed, high-resolution photographs for the hero and each business division.
   - Suggested subjects: African mineral resources and trade; mechanized farming; property development; hospitality and tourism; music production and publishing.
   - Current artwork in `assets/img/` is original vector illustration used as a credible interim treatment. It is not photography and does not depict company assets.

3. **News & Insights content**
   - Supply article titles, dates, summaries, images and body copy when ready.
   - Populate `assets/js/news.js` with the documented `window.KS_NEWS` shape, or connect a CMS that emits the same array.

4. **Contact form destination**
   - The form currently validates locally and opens the visitor's email client with a prepared message to `Kingssynergy@gmail.com`. It does not send data to a server.
   - For a server-side form: provide the endpoint URL, required payload format, spam-protection requirements and a success/failure redirect or response contract. Replace the submit handler in `assets/js/main.js`.

## Information to confirm before publishing

- Company registration or verification details, if the group wants them shown.
- A confirmed physical location / coordinates, if a map is required. No map has been embedded because coordinates were not supplied.
- Social media account URLs. The footer currently says "Social profiles: to be confirmed" and no social links have been invented.
- Preferred contact email for partnership enquiries, if it should differ from the two supplied addresses.
- Business hours, if they should be published.
- Any approved description of the group's structure or ownership.
- Any approved statement about geographic footprint, operations or market reach.

## Per-division details (optional but valuable)

For each of the five divisions, supply:

- A short confirmed description of current activities, if any.
- Approved examples of the kind of work or opportunities the division pursues.
- Any projects, properties, partners or assets that may be named publicly.
- Any licences, certifications or memberships that can be verified.
- A preferred image and caption.

Until this information is supplied, division pages use general sector overviews and clearly framed "areas of conversation" rather than claims of completed work.

## Text already supplied and used exactly

- Company name: KingsSynergy Group of Companies
- Tagline: Local Roots. Global Reach. Shared Value.
- Vision: To connect Africa's trade, resources, talent and enterprises to the global market.
- Mission: To create synergies among enterprises through integrated development and partnerships.
- All telephone numbers, email addresses and postal/physical addresses.

Please review the final wording with the company owner before launch, especially where general positioning has been used in place of confirmed company-specific detail.
