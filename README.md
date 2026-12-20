# Trillium

Static artist website for Trillium, one half of K Space with Pauly Cee.
Existing repository: `bolus00/djbolus`. Current domain: `trilliummusic.net`.

GitHub Pages custom domain, CNAME, canonical URL, Pauly Cee's K Space link,
and the legacy `/bolus/` redirect now use `trilliummusic.net`.
Enforce HTTPS is enabled, with a certificate covering the bare and www domains.

Namecheap Advanced DNS: four A records for @ pointing to 185.199.108.153,
185.199.109.153, 185.199.110.153, 185.199.111.153; CNAME www points to
bolus00.github.io. Remove conflicting parking/URL redirects, not email records.

SoundCloud links and the embedded player use https://soundcloud.com/trilliumdj.
Resident Advisor links have been removed. Existing asset filenames are preserved. Booking stays FormSubmit,
sent to chriscbolus@gmail.com with pauleyc@gmail.com CC.

## Updating Original Productions

On the editorial redesign branch, edit `releases.js` to update the music gallery.
Each entry contains a title, artwork path, artist credits, record label, genre,
and a list of individual streaming links. The order of entries controls the gallery order.

- Save square cover artwork in `assets/releases/` and set the `artwork` path in the entry.
- Copy an existing entry to add a new production. Replace the title, credits, artwork and links.
- Use the exact track or release URL for each streaming service. Leave unknown label and genre values blank, and omit streaming services without a confirmed link.
- Include only released tracks or public productions approved for the website. Keep unreleased material outside the public repository until approved.
- Open `index.html` in a browser to preview the gallery. The page works locally without installing packages or starting a server.

The five existing covers are publicly available SoundCloud artwork. They can be replaced with approved high-resolution files while keeping the existing filenames, or by updating the artwork paths.
