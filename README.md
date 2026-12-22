# Türkiye Museum Timing

Find the latest time to reach a museum and still have time to queue, enter and explore before closing.

[Open the interactive tool](https://muratbasar.github.io/turkiye-museum-timing/) · [Download the project](https://github.com/muratbasar/turkiye-museum-timing/archive/refs/heads/main.zip)

## Work backwards from closing time

Suppose a museum closes at 18:00 and accepts entry until 17:00. A 90-minute visit requires entry by 16:30. With 15 minutes in the queue, aim to reach the museum by 16:15 or earlier.

Replace the example hours with information for your date. Last ticket sale and last admission may differ. Use the earlier applicable deadline, allow extra time for security and check any separate galleries. The tool cannot predict closures, crowds or ticket availability.

## Run locally

Extract the archive and open `index.html` in a browser. The tool works from the local files without a build step or a network connection. It keeps inputs in the tab and uses no analytics or external scripts. Use **Print** to save a PDF.

The calculations and interface live in `app.js`. Run `node --test test.cjs` with Node.js 20 or newer to check the logic. No packages are required.

## Planning references

These related pages on **guideofturkiye.site** are part of the publisher’s travel portfolio.

- [Türkiye Travel Guide](https://guideofturkiye.site/) — Find the visitor information for the place you want to see.
- [Ephesus Opening Hours](https://guideofturkiye.site/places/efes) — Check the ticket office cutoff separately from closing time.
- [Göreme Open Air Museum Tickets](https://guideofturkiye.site/places/goreme) — Look up museum hours and admission details for Cappadocia.
