/* ─────────────────────────────────────────────────────────────
   AYSOUDA — everything you are likely to edit lives in this file.

   1. CONTACT   Her details, and where the enquiry form sends to.
   2. FILTERS   The gallery categories.
   3. PHOTOS    One line per photograph in the gallery.
   4. PIECES    The cakes that have their own detail view.

   The words on the page itself (headline, About text, footer)
   are in index.html.
   ───────────────────────────────────────────────────────────── */

window.AYSOUDA = {

  /* 1. CONTACT ─ leave a value as '' to hide that button.
        whatsapp:  full number with country code, digits only, e.g. '447700900123'
        instagram: the handle without @, e.g. 'aysouda.cakes'
        email:     e.g. 'hello@example.com'                                  */
  contact: {
    whatsapp: '',
    instagram: '',
    email: ''
  },

  /* The enquiry form.
       - With a WhatsApp number above, the form opens WhatsApp with the
         visitor's message already written. With only an email, it opens
         their email app the same way.
       - To have enquiries arrive in an inbox without the visitor leaving the
         page, create a free form at https://formspree.io (or a similar
         service) and paste its address here, e.g. 'https://formspree.io/f/abcdwxyz' */
  form: {
    endpoint: ''
  },

  /* 2. FILTERS ─ id is used in each photo's tags; label is what visitors see. */
  filters: [
    { id: 'fruit-flowers', label: 'Fruit & flowers' },
    { id: 'painted',       label: 'Painted & gilded' },
    { id: 'birthdays',     label: 'Birthdays' },
    { id: 'christmas',     label: 'Christmas' },
    { id: 'small',         label: 'Tarts & small bakes' }
  ],

  /* 3. PHOTOS ─ shown in the gallery in this order.

        To add a new photograph the simple way:
          a) put the picture in the images folder, e.g. images/lemon-cake.jpg
          b) add a line like this anywhere in the list:
             { file: 'lemon-cake.jpg', title: 'Lemon Cake', alt: 'Describe the picture', tags: ['fruit-flowers'] },

        (The lines below use id / w / h / sizes because those photos were
         exported at three sizes for fast loading. See README.md.)          */
  photos: [
    { id: 'merry-bright',        w: 3024, h: 4032, sizes: [480, 960, 1600], title: 'Merry & Bright',            tags: ['christmas'],                  alt: 'A white cake with red and green drips, Merry Christmas lettering and festive figures on top, held up outdoors.' },
    { id: 'midnight',            w: 1086, h: 1448, sizes: [480, 960, 1086], title: 'Midnight',                  tags: ['painted'],                    alt: 'A tall cake painted in washes of midnight blue and violet, crowned with black piped peaks and silver pearls, on sunlit marble.' },
    { id: 'two-hearts',          w: 880,  h: 1168, sizes: [480, 880],       title: 'Bye 20s, Hello 30s',        tags: ['birthdays'],                  alt: 'A heart-shaped cake split in two, one half dark brown reading Bye 20s, the other cream reading Hello 30s.' },
    { id: 'daisies',             w: 1086, h: 1448, sizes: [480, 960, 1086], title: 'Daisies on Yellow',         tags: ['fruit-flowers'],              alt: 'A yellow buttercream cake seen from above, half covered in white daisies and purple asters.' },
    { id: 'teal-gold',           w: 1600, h: 1600, sizes: [480, 960, 1600], title: 'Teal & Gold',               tags: ['painted', 'fruit-flowers'],   alt: 'A teal cake scattered with gold leaf, with blueberries, mint and gold spheres.' },
    { id: 'winter-wreath',       w: 1394, h: 1600, sizes: [480, 960, 1394], title: 'Winter Wreath',             tags: ['christmas'],                  alt: 'A red cake seen from above with a piped green wreath, red bows and the words Merry Christmas.' },
    { id: 'figs-in-white',       w: 1200, h: 1600, sizes: [480, 960, 1200], title: 'Figs in White',             tags: ['fruit-flowers'],              alt: 'A tall white cake with a ruffled piped rim, cut figs, dark berries and rosemary.' },
    { id: 'long-table',          w: 5120, h: 2880, sizes: [480, 960, 1600], title: 'Orange & Bramble',          tags: ['fruit-flowers'],              alt: 'A long rectangular cream cake with a piped border, orange slices, dark berries and rosemary, on a deep red cloth.' },
    { id: 'autumn-palette',      w: 1200, h: 1600, sizes: [480, 960, 1200], title: 'Autumn Palette',            tags: ['painted', 'fruit-flowers'],   alt: 'A white cake with palette-knife strokes of orange and yellow, topped with dried orange slices and acorns.' },
    { id: 'brambles-on-blue-2',  w: 2268, h: 4032, sizes: [480, 960, 1600], title: 'Brambles on Blue',          tags: ['birthdays', 'fruit-flowers'], alt: 'A royal blue cake crowned with blackberries, blueberries and mint, with a gold Happy Birthday plaque, on a patterned cloth.' },
    { id: 'pistachio',           w: 2000, h: 2000, sizes: [480, 960, 1600], title: 'Pistachio & Pomegranate',   tags: ['small', 'fruit-flowers'],     alt: 'A pale green tart seen from above, ringed with chopped pistachio and pomegranate seeds, on dark slate.' },
    { id: 'christmas-garland',   w: 1448, h: 1086, sizes: [480, 960, 1448], title: 'Christmas Garland',         tags: ['christmas'],                  alt: 'A white rectangular cake reading Merry Christmas, framed by a piped garland of red roses, green swirls, pine cones and gold baubles.' },
    { id: 'berries-chocolate',   w: 1200, h: 1600, sizes: [480, 960, 1200], title: 'Berries & Chocolate',       tags: ['fruit-flowers'],              alt: 'A cake with a chocolate drip, piled with strawberries, raspberries, blackberries, blueberries and mint.' },
    { id: 'tulips',              w: 1599, h: 1278, sizes: [480, 960, 1599], title: 'Tulips & Speckled Eggs',    tags: ['fruit-flowers'],              alt: 'A pastel cake with a pale drip, topped with tulips and speckled eggs, against a dark background.' },
    { id: 'god-bless',           w: 3024, h: 4032, sizes: [480, 960, 1600], title: 'God Bless',                 tags: ['fruit-flowers'],              alt: 'A white textured cake topped with white roses and a gold dove, with gold lettering reading God Bless.' },
    { id: 'orange-swirl',        w: 1200, h: 1600, sizes: [480, 960, 1200], title: 'Orange Swirl',              tags: ['small'],                      alt: 'A swirled ring cake dusted with sugar, an orange twist at its centre and cinnamon sticks beside it.' },
    { id: 'reindeer',            w: 1200, h: 1600, sizes: [480, 960, 1200], title: 'Reindeer in Roses',         tags: ['christmas'],                  alt: 'A caramel-coloured cake seen from above with antlers, red roses, pine sprigs and berries.' },
    { id: 'thirty-nine',         w: 2048, h: 1536, sizes: [480, 960, 1600], title: 'Thirty-Nine',               tags: ['birthdays', 'painted'],       alt: 'A cake striped in orange, yellow and pink, half covered in a chocolate drip, with silver number candles reading 39.' },
    { id: 'citrus-confetti',     w: 2268, h: 4032, sizes: [480, 960, 1600], title: 'Citrus Confetti',           tags: ['fruit-flowers'],              alt: 'A white cake dotted all over with small orange segments, pomegranate seeds and tiny green leaves.' },
    { id: 'roses-for-tea',       w: 2048, h: 1152, sizes: [480, 960, 1600], title: 'Roses for Tea',             tags: ['fruit-flowers'],              alt: 'A pink cake with piped roses on a silver stand, on a paisley tablecloth beside tea cups, floral china and a glass teapot.' },
    { id: 'christmas-boxes',     w: 1529, h: 2048, sizes: [480, 960, 1529], title: 'Christmas Boxes',           tags: ['christmas', 'small'],         alt: 'Two gift boxes of cupcakes piped in red, green, cream and chocolate, among pine branches and red ribbon.' },
    { id: 'ice-kingdom',         w: 1600, h: 1600, sizes: [480, 960, 1600], title: 'Ice Kingdom',               tags: ['birthdays'],                  alt: 'A birthday cake in bands of ice blue and violet with snowflakes, on a silver stand, surrounded by figurines.' },
    { id: 'forty-one',           w: 1536, h: 2048, sizes: [480, 960, 1536], title: 'Forty-One',                 tags: ['birthdays'],                  alt: 'A birthday cake with a chocolate drip, candles reading 41, sweets on top and a cartoon portrait of a photographer on the side.' },
    { id: 'brambles-on-blue',    w: 2268, h: 4032, sizes: [480, 960, 1600], title: 'Brambles on Blue, front',   tags: ['birthdays', 'fruit-flowers'], alt: 'The royal blue birthday cake seen from the front, its gold Happy Birthday plaque catching the light.' },
    { id: 'christmas-table',     w: 1014, h: 1440, sizes: [480, 960, 1014], title: 'The Christmas Table',       tags: ['christmas'],                  alt: 'Three cakes in a row on a long table: a red Merry Christmas wreath cake, a reindeer cake with antlers and a yellow and white cake.' },
    { id: 'berries-chocolate-2', w: 1200, h: 1048, sizes: [480, 960, 1200], title: 'Berries & Chocolate, front', tags: ['fruit-flowers'],             alt: 'The chocolate drip cake from the front, berries arranged around the top and at the base.' },
    { id: 'ice-kingdom-2',       w: 3000, h: 4000, sizes: [480, 960, 1600], title: 'Ice Kingdom, at home',      tags: ['birthdays'],                  alt: 'The ice blue and violet birthday cake in a kitchen, with figurines standing on and around it.' }
  ],

  /* 4. PIECES ─ cakes with a detail view. `photos` lists photo ids (or files)
        from the list above; the first one is shown largest.
        Only describe what can be seen. Flavours, sizes and prices are left
        out on purpose: add a line to `notes` when you want to include them. */
  pieces: [
    {
      id: 'merry-bright',
      title: 'Merry & Bright',
      photos: ['merry-bright'],
      text: 'White buttercream with red and green drips running down the sides, Merry Christmas in red lettering, and a small cast of festive figures gathered on a sprinkled top.',
      notes: ['Textured white buttercream finish', 'Red and green drips, half and half', 'Merry Christmas lettering', 'Santa, snowman, tree and reindeer toppers']
    },
    {
      id: 'midnight',
      title: 'Midnight',
      photos: ['midnight'],
      text: 'Buttercream brushed in layers of indigo, violet and storm white until the sides read like a night sky. Black piped peaks crown the top, each one finished with a silver pearl.',
      notes: ['Hand-painted buttercream in layered washes', 'Piped crown and a rosette border at the base', 'Silver pearls', 'A single tall tier']
    },
    {
      id: 'two-hearts',
      title: 'Bye 20s, Hello 30s',
      photos: ['two-hearts'],
      text: 'One heart, two decades. The dark half bows out, the pale half steps in, and a piped shell border runs all the way round to hold them together.',
      notes: ['Heart-shaped, finished in two colours', 'Shell-piped borders, top and base', 'A message lettered on each half']
    },
    {
      id: 'teal-gold',
      title: 'Teal & Gold',
      photos: ['teal-gold'],
      text: 'A smooth teal finish flecked with gold leaf, ringed with blueberries, fresh mint and gilded spheres. Quiet from across the room, rich up close.',
      notes: ['Smooth buttercream finish in deep teal', 'Flecks of gold leaf', 'Blueberries, mint and gold spheres']
    },
    {
      id: 'brambles-on-blue',
      title: 'Brambles on Blue',
      photos: ['brambles-on-blue-2', 'brambles-on-blue'],
      text: 'Royal blue under a wreath of blackberries, blueberries and mint, signed in gold. It was photographed on a patterned cloth that could hold its own against it.',
      notes: ['Royal blue finish', 'A wreath of blackberries, blueberries and mint', 'Gold mirror Happy Birthday plaque']
    },
    {
      id: 'autumn-palette',
      title: 'Autumn Palette',
      photos: ['autumn-palette'],
      text: 'Palette-knife strokes of amber, saffron and rust across white, under dried orange wheels, acorns and a tied bundle of cinnamon.',
      notes: ['Palette-knife painting on a white finish', 'Dried orange wheels and acorns', 'Cinnamon and a pine cone at the base']
    },
    {
      id: 'figs-in-white',
      title: 'Figs in White',
      photos: ['figs-in-white'],
      text: 'A tall white cake with a ruffled piped crown, set with cut figs, dark berries and a single sprig of rosemary.',
      notes: ['Tall, smooth white finish', 'Ruffled piping at the rim and base', 'Cut figs, berries and rosemary']
    }
  ]
};
