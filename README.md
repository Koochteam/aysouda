# Aysouda

A portfolio website for Aysouda's cakes. It is a plain static site: HTML, CSS and
JavaScript, with no framework, no build step and nothing to install.

## Preview it

Double-click `index.html`. That is all.

If you prefer a local server (closer to how it behaves online):

    cd aysouda
    python3 -m http.server 8000

then open http://localhost:8000

## What is where

    index.html        the page and all of its words (headline, About text, footer)
    css/site.css      the design: colours, type, layout, motion
    js/content.js     contact details, gallery photos, cake detail views  <- edit this most
    js/site.js        behaviour: gallery, photo viewer, detail views, menu
    images/           every photograph, as WebP at three sizes
    favicon.svg       browser tab icon
    og.jpg            the preview picture shown when the link is shared
    tools/            optional helper for preparing new photos

## Change the contact details

Open `js/content.js`. At the top:

    contact: {
      whatsapp: '',     // digits only, with country code: '447700900123'
      instagram: '',    // handle without @
      email: ''
    },

Fill in any of the three and the links appear in the Contact section.

## Connect the enquiry form

The form needs somewhere to send to. It picks the first of these that is set:

1. `form.endpoint` in `js/content.js`: enquiries arrive in an inbox and the
   visitor stays on the page. Create a free form at https://formspree.io,
   copy its address (`https://formspree.io/f/...`) and paste it in.
2. `contact.whatsapp`: the button reads "Continue in WhatsApp" and opens
   WhatsApp with the visitor's message already written.
3. `contact.email`: the same, in the visitor's email app.

Until one is set, the form tells the visitor it is not connected and sends nothing.

## Add a cake photograph

Simple way:

1. Put the picture in `images/`, for example `images/lemon-cake.jpg`.
2. In `js/content.js`, add a line to the `photos` list:

       { file: 'lemon-cake.jpg', title: 'Lemon Cake', alt: 'Describe the picture', tags: ['fruit-flowers'] },

It appears in the gallery and the photo viewer straight away. `tags` decide which
filters it shows under: `fruit-flowers`, `painted`, `birthdays`, `christmas`, `small`.
To add a category, add a line to `filters` in the same file.

Faster-loading way (optional, needs Python): run
`python3 tools/make-sizes.py path/to/photo.jpg lemon-cake` and paste the line it prints.

To give a cake its own detail view, add an entry to `pieces` in `js/content.js`
(title, description, design notes, and which photos to show).

## Edit the text

- Headline, introduction, About and footer: `index.html`. Search for the sentence
  you want to change and type over it.
- Cake names, descriptions and design notes: `js/content.js`.

Flavours, sizes and prices have been left out because they were not known. Add
them as extra lines in a piece's `notes` whenever you like.

## Put it online

Any static host works. The two easiest:

- **Netlify Drop**: go to https://app.netlify.com/drop and drag the whole
  `aysouda` folder onto the page. You get a live address in under a minute, and
  can attach a custom domain afterwards.
- **GitHub Pages / Cloudflare Pages**: upload the folder to a repository and
  switch Pages on. No build command; the output folder is the root.

After it has a real address, open `index.html` and change
`<meta property="og:image" content="og.jpg">` to the full address, for example
`https://your-domain.com/og.jpg`, so link previews show the picture everywhere.

## Notes on the photographs

- The cakes themselves are untouched: no retouching, no colour changes.
- Two photos were trimmed for privacy only: bystanders at the edge of the
  Christmas table photo, and the pixelated block above the second
  Berries & Chocolate photo.
- Four top-down photos also have a square crop (`*-disc-*.webp`) for the
  "Seen from above" turntable. The full versions are in the gallery.
