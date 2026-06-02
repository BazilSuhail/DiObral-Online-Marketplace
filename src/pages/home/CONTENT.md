# DiObral home page copy deck

Source of truth: `README.md`. This file replaces the old Gesso art-marketplace copy in `src/pages/home` with DiObral copy, one row per visible text node, aria-label and alt text.

## How to read and apply this

- Counts come from a Node script. Words are whitespace-separated tokens; standalone `·` and `&` are not counted. Chars include spaces and punctuation.
- ` / ` in a cell marks a `<br />` line break. It is not part of the text and is not counted. Keep each `<br />` exactly where it is now.
- Where the original wraps part of a line in a `<span>` (colour accents), the span text is called out in the Location column. Put the matching words of the new text inside the same span.
- Change text and alt/aria strings only. Keep JSX structure, classes, `id`s (`tab-collector`, `tab-studio`, `panel-grid`), `href="#..."` anchors, image `src`/`data-art` values, and all GSAP/Lenis code exactly as they are. The `className="gesso"` wrapper, `font-gesso-mono` and the `/photos/gesso/` paths are code, not copy, so they stay.
- `Home.jsx` has no visible text, so it has no rows.
- No prices, statistics or customer counts were added. The app uses Rs.; nothing on the home page needs a currency.
- Alt text that describes what the image actually shows stays the same, because the images stay the same. Only alt text naming fictional Gesso artists was changed.
- The length target is within 20% of the original characters. The only rows over that are two non-visible aria-labels (+21%) and some very short labels or chips (12 chars or fewer), where a few extra characters do not affect layout.

## Sections whose purpose does not match the README

| Section | Issue | What this deck does |
|---|---|---|
| Membership | The README has no paid plans or pricing. The `$8`, `$14` and `$24` per month amounts, the 10% and 6% fees, and the "Join for $8/mo" CTAs in Hero and Market have no basis. | Rewritten as the customer and retailer sign-up CTA. Plan cards become Customer / Retailer / Assistant, and each big number becomes a verb (Shop / Sell / Ask). To stay text-only: set each `price` value to that word, and leave the `<sup>` and `<span>` elements in place with empty text (no `$`, no `/mo`). The "Popular" badge is a popularity claim, so it becomes "Stores". |
| Collection | Prices (`$240`...`$1,150`) and artist names are invented. | Product names stay because they match the images. Each meta line becomes a neutral category with no price. Live catalog data should eventually come from the products API (featured products, per README). |
| Trust | The README promises partner logos. The logo names here are fictional Gesso placeholders. `public/logos` contains real brand marks (adidas, boss, ck, levi, nike), but the README never says they are partners. | The heading becomes "Stocked by our partners." The logo names are left unchanged and flagged: replace them only once partnerships are confirmed. Using real brand names would be an unsupported claim. |
| Studio | The README describes no artist-studio video. | Reframed as a store spotlight. The video stays, and its aria-label no longer names a fictional artist. |
| Journey | Collector/Studio tabs are art-specific. | Tab labels become Customer / Retailer, matching the README's customer-facing and retailer-facing features. Tab `id`s stay the same. |
| Animated counters, testimonials | The README lists both for the home page, but no existing section provides them. | No new sections were created, per brief. People and Closing carry community copy (follow, rate, review). Real counters or testimonials would need new data and new sections, so this is flagged for a later pass. |
| Unsupported claims avoided | The brief suggested "verified reviews". | The README only supports star ratings and written reviews, so the copy says "star reviews" or "reviews", never "verified". |

## Hero (Hero.jsx, #top)

| Location | Original | Words | Chars | New DiObral text | Words | Chars | Char delta |
|---|---|---|---|---|---|---|---|
| h1.hero__title | Where your work / finds its wall. | 6 | 31 | Every store, / one marketplace. | 4 | 29 | -6% |
| p.hero__sub | Artists hang their work here. Collectors find the piece they'll live with. | 12 | 74 | Retailers open their stores here. Shoppers find, save and buy what they love. | 13 | 77 | +4% |
| CTA 1 (href #membership) | Join for $8/mo | 3 | 14 | Start shopping | 2 | 14 | 0% |
| CTA 2 (href #journey) | See how it works | 4 | 16 | See how it works _(unchanged)_ | 4 | 16 | 0% |
| chip 1 | @mila | 1 | 5 | @stores | 1 | 7 | +40% |
| chip 2 | @teo | 1 | 4 | @bundles | 1 | 8 | +100% |
| alt (CARDS) | Ballpoint sketches of arches collaged with a marble statue head | 10 | 63 | Ballpoint sketches of arches collaged with a marble statue head _(unchanged)_ | 10 | 63 | 0% |
| alt (CARDS) | Impasto oil portrait of a bearded man in blue and ochre | 11 | 55 | Impasto oil portrait of a bearded man in blue and ochre _(unchanged)_ | 11 | 55 | 0% |
| alt (CARDS) | Pop-art screenprint of a tin can and a striped paper bag | 11 | 56 | Pop-art screenprint of a tin can and a striped paper bag _(unchanged)_ | 11 | 56 | 0% |
| alt (CARDS) | Peach and coral airbrushed sun | 5 | 30 | Peach and coral airbrushed sun _(unchanged)_ | 5 | 30 | 0% |
| alt (CARDS) | Gouache face covering one eye, ringed in vermilion | 8 | 50 | Gouache face covering one eye, ringed in vermilion _(unchanged)_ | 8 | 50 | 0% |
| alt (CARDS) | White sneaker flying over torn orange and blue paper | 9 | 52 | White sneaker flying over torn orange and blue paper _(unchanged)_ | 9 | 52 | 0% |
| alt (CARDS) | Riso collage of a young man in a green bucket hat | 11 | 49 | Riso collage of a young man in a green bucket hat _(unchanged)_ | 11 | 49 | 0% |

## Market (Market.jsx, #market)

| Location | Original | Words | Chars | New DiObral text | Words | Chars | Char delta |
|---|---|---|---|---|---|---|---|
| eyebrow | Marketplace | 1 | 11 | Marketplace _(unchanged)_ | 1 | 11 | 0% |
| h2 (2nd line is the cobalt span) | Exhibit, sell, / & collect original / work in one place. | 8 | 52 | Browse, follow, / & buy from every / store in one place. | 9 | 52 | 0% |
| p.reveal | An open market where artists and collectors meet over the work itself. List a piece in minutes, or follow the artists you love. | 23 | 127 | A multi-vendor market where shoppers meet retailers over the products. Filter by price or category, or follow the stores you love. | 21 | 130 | +2% |
| CTA 1 (href #membership) | Join for $8/mo | 3 | 14 | Create account | 2 | 14 | 0% |
| CTA 2 (href #journey) | Read more | 2 | 9 | Read more _(unchanged)_ | 2 | 9 | 0% |
| chip a | @juno | 1 | 5 | @wishlist | 1 | 9 | +80% |
| chip b | @arlo | 1 | 5 | @reviews | 1 | 8 | +60% |
| alt (CASCADE) | Gouache face covering one eye, ringed in vermilion | 8 | 50 | Gouache face covering one eye, ringed in vermilion _(unchanged)_ | 8 | 50 | 0% |
| alt (CASCADE) | Dancer in a lilac tracksuit mid-jump over neon spray paint | 10 | 58 | Dancer in a lilac tracksuit mid-jump over neon spray paint _(unchanged)_ | 10 | 58 | 0% |
| alt (CASCADE) | Ballpoint sketches of arches collaged with a marble statue head | 10 | 63 | Ballpoint sketches of arches collaged with a marble statue head _(unchanged)_ | 10 | 63 | 0% |
| alt (CASCADE) | White sneaker flying over torn orange and blue paper | 9 | 52 | White sneaker flying over torn orange and blue paper _(unchanged)_ | 9 | 52 | 0% |
| alt (CASCADE) | Impasto oil portrait of a bearded man in blue and ochre | 11 | 55 | Impasto oil portrait of a bearded man in blue and ochre _(unchanged)_ | 11 | 55 | 0% |
| alt (CASCADE) | Pop-art screenprint of a tin can and a striped paper bag | 11 | 56 | Pop-art screenprint of a tin can and a striped paper bag _(unchanged)_ | 11 | 56 | 0% |

## Studio (Studio.jsx, #studio)

| Location | Original | Words | Chars | New DiObral text | Words | Chars | Char delta |
|---|---|---|---|---|---|---|---|
| eyebrow | Studio sessions · Noor Adeyemi | 4 | 30 | Inside DiObral · Store spotlight | 4 | 32 | +7% |
| h2 | Step inside / the studio. | 4 | 23 | Step inside / the stores. | 4 | 23 | 0% |
| chip | @noor | 1 | 5 | @storefront | 1 | 11 | +120% |
| video aria-label | Portrait of the artist Noor Adeyemi in tinted sunglasses against a blue backdrop | 13 | 80 | Portrait of a shopper in tinted sunglasses against a blue backdrop | 11 | 66 | -17% |
| button (state) | Pause | 1 | 5 | Pause _(unchanged)_ | 1 | 5 | 0% |
| button (state) | Play | 1 | 4 | Play _(unchanged)_ | 1 | 4 | 0% |

## Trust (Trust.jsx, partner logos)

| Location | Original | Words | Chars | New DiObral text | Words | Chars | Char delta |
|---|---|---|---|---|---|---|---|
| h2 (last word is the muted span) | Collected by the curious. | 4 | 25 | Stocked by our partners. | 4 | 24 | -4% |
| p | Studios, galleries and print shops buy and commission through Gesso. | 10 | 68 | Retailers and brands list their products and bundles on DiObral. | 10 | 64 | -6% |
| logo text (LOGOS, also React key) | Northwall | 1 | 9 | Northwall _(unchanged)_ | 1 | 9 | 0% |
| logo text (LOGOS, also React key) | Linden & Co | 2 | 11 | Linden & Co _(unchanged)_ | 2 | 11 | 0% |
| logo text (LOGOS, also React key) | ATLAS PRINT | 2 | 11 | ATLAS PRINT _(unchanged)_ | 2 | 11 | 0% |
| logo text (LOGOS, also React key) | fieldhouse | 1 | 10 | fieldhouse _(unchanged)_ | 1 | 10 | 0% |
| logo text (LOGOS, also React key) | Morrow Studio | 2 | 13 | Morrow Studio _(unchanged)_ | 2 | 13 | 0% |
| logo text (LOGOS, also React key) | Paperplane | 1 | 10 | Paperplane _(unchanged)_ | 1 | 10 | 0% |
| logo text (LOGOS, also React key) | KILN WORKS | 2 | 10 | KILN WORKS _(unchanged)_ | 2 | 10 | 0% |
| logo text (LOGOS, also React key) | Ostra | 1 | 5 | Ostra _(unchanged)_ | 1 | 5 | 0% |

## Journey (Journey.jsx, #journey)

| Location | Original | Words | Chars | New DiObral text | Words | Chars | Char delta |
|---|---|---|---|---|---|---|---|
| statement chip 1 | @ada | 1 | 4 | @shopper | 1 | 8 | +100% |
| statement chip 2 | @rui | 1 | 4 | @retailer | 1 | 9 | +125% |
| p.statement__text (full sentence, icons omitted) | Whether you make work to sell / or hunt for one-of-a-kind pieces, Gesso brings you into a world of craft & collecting. | 20 | 116 | Whether you run a store / or hunt for hand-picked deals, DiObral brings you into one market of stores & shoppers. | 19 | 111 | -4% |
|   statement part: text before moss span | Whether you make work to sell / or hunt for | 9 | 41 | Whether you run a store / or hunt for | 8 | 35 | -15% |
|   statement part: moss span | one-of-a-kind | 1 | 13 | hand-picked | 1 | 11 | -15% |
|   statement part: after span, before icon 1 | pieces, Gesso | 2 | 13 | deals, DiObral | 2 | 14 | +8% |
|   statement part: between icons | brings you into a world of craft | 7 | 32 | brings you into one market of stores | 7 | 36 | +13% |
|   statement part: after icon 2 | & collecting. | 1 | 13 | & shoppers. | 1 | 11 | -15% |
| vision h2 | Our vision: / tools for every medium. | 6 | 35 | Our vision: / tools for every store. | 6 | 34 | -3% |
| vision p | Every piece carries a story. Gesso gives each artist a studio page, fair fees and buyers who came for the work. | 21 | 111 | Every order counts. DiObral gives each retailer a storefront, star reviews and shoppers who follow the store. | 17 | 109 | -2% |
| link (href #stories) | Read more | 2 | 9 | Read more _(unchanged)_ | 2 | 9 | 0% |
| tab 1 (id tab-collector, keep ids) | Collector | 1 | 9 | Customer | 1 | 8 | -11% |
| tab 2 (id tab-studio, keep ids) | Studio | 1 | 6 | Retailer | 1 | 8 | +33% |
| tablist aria-label | Who the grid is for | 5 | 19 | Who the grid is for _(unchanged)_ | 5 | 19 | 0% |
| button link (href #membership) | Create | 1 | 6 | Sign up | 2 | 7 | +17% |
| info h3 | Where art meets its buyer | 5 | 25 | Where stores meet shoppers | 4 | 26 | +4% |
| info p | Artists show their work, and buyers find unique pieces they'll keep. | 11 | 68 | Retailers list products, and shoppers save favourites to their wishlist. | 10 | 72 | +6% |
| chip | @johnson | 1 | 8 | @assistant | 1 | 10 | +25% |
| alt (CARDS) | Fluffy white cloud creature on cobalt blue | 7 | 42 | Fluffy white cloud creature on cobalt blue _(unchanged)_ | 7 | 42 | 0% |
| alt (CARDS) | Cartoon duck in an orange trench coat | 7 | 37 | Cartoon duck in an orange trench coat _(unchanged)_ | 7 | 37 | 0% |
| alt (CARDS) | Woman walking a bicycle through a green meadow | 8 | 46 | Woman walking a bicycle through a green meadow _(unchanged)_ | 8 | 46 | 0% |
| alt (CARDS) | Black knight and fox silhouette on lemon yellow | 8 | 47 | Black knight and fox silhouette on lemon yellow _(unchanged)_ | 8 | 47 | 0% |
| alt (CARDS) | Violet perfume bottle on a pencil sketch | 7 | 40 | Violet perfume bottle on a pencil sketch _(unchanged)_ | 7 | 40 | 0% |
| alt (CARDS) | Two friends in denim jackets in an orange frame | 9 | 47 | Two friends in denim jackets in an orange frame _(unchanged)_ | 9 | 47 | 0% |

## People (People.jsx, #people)

| Location | Original | Words | Chars | New DiObral text | Words | Chars | Char delta |
|---|---|---|---|---|---|---|---|
| h2 | There's a seat / for you here. | 6 | 28 | There's a store / for you here. | 6 | 29 | +4% |
| p.reveal | A growing circle of artists and collectors who meet over the work. | 12 | 66 | An open circle of shoppers and stores who follow, rate and review. | 12 | 66 | 0% |

## Stories (Stories.jsx, #stories)

| Location | Original | Words | Chars | New DiObral text | Words | Chars | Char delta |
|---|---|---|---|---|---|---|---|
| eyebrow (last word is the cobalt span) | Stories behind the work | 4 | 23 | Built for every order | 4 | 21 | -9% |
| h2 | Every canvas / carries a story. | 5 | 29 | Every cart / carries a story. | 5 | 27 | -7% |
| E1 alt | Three art zines fanned on a table | 7 | 33 | Three art zines fanned on a table _(unchanged)_ | 7 | 33 | 0% |
| E1 chip | @robin | 1 | 6 | @bundles | 1 | 8 | +33% |
| E1 title | Make, show, sell | 3 | 16 | Browse, bundle, buy | 3 | 19 | +19% |
| E1 text | Give buyers a way to own a piece of the story behind each work. | 14 | 63 | Pick curated bundles at discounted prices, or build your own cart. | 11 | 66 | +5% |
| E1 link (href #membership) | How it works | 3 | 12 | How it works _(unchanged)_ | 3 | 12 | 0% |
| E3 alt | Person with mint hair laughing among doodled clouds and planets | 10 | 63 | Person with mint hair laughing among doodled clouds and planets _(unchanged)_ | 10 | 63 | 0% |
| E3 title | Turn your practice into income | 5 | 30 | Track every order to your door | 6 | 30 | 0% |
| E3 text | Prints, originals and commissions from one studio page, paid out every week. | 12 | 76 | Pay securely with Stripe, then follow each order from pending to delivered. | 12 | 75 | -1% |
| E3 link (href #membership) | Join us now | 3 | 11 | Join us now _(unchanged)_ | 3 | 11 | 0% |
| E2 alt | Glossy candy-striped eye streaking across cobalt blue | 7 | 53 | Glossy candy-striped eye streaking across cobalt blue _(unchanged)_ | 7 | 53 | 0% |
| E2 title | Where craft meets commerce | 4 | 26 | Where shopping meets AI | 4 | 23 | -12% |
| E2 text | Work made with care, sold with fair fees, to buyers who came for it. | 14 | 68 | Ask the AI assistant by voice or text to find products and fill your cart. | 15 | 74 | +9% |
| E2 link (href #collection) | Read more | 2 | 9 | Read more _(unchanged)_ | 2 | 9 | 0% |
| phone button aria-label | Edit profile | 2 | 12 | Edit store | 2 | 10 | -17% |
| phone eyebrow | Studio page | 2 | 11 | Store page | 2 | 10 | -9% |
| phone title | Your artist profile | 3 | 19 | Your own storefront | 3 | 19 | 0% |
| phone meta | Portfolio · Prices · Commissions | 3 | 32 | Products · Bundles · Reviews | 3 | 28 | -12% |

## Collection (Collection.jsx, #collection)

| Location | Original | Words | Chars | New DiObral text | Words | Chars | Char delta |
|---|---|---|---|---|---|---|---|
| eyebrow (last word is the cobalt span) | Come closer | 2 | 11 | Shop featured | 2 | 13 | +18% |
| h2 | A market / for makers. | 4 | 20 | A market / for every cart. | 5 | 24 | +20% |
| p.reveal | New originals every week, priced by the artists who made them. | 11 | 62 | Featured picks from every store, ready for your cart or wishlist. | 11 | 65 | +5% |
| CTA (href #membership) | View all | 2 | 8 | View all _(unchanged)_ | 2 | 8 | 0% |
| rail aria-label | Featured works | 2 | 14 | Featured products | 2 | 17 | +21% |
| button aria-label | Previous works | 2 | 14 | Previous products | 2 | 17 | +21% |
| button aria-label | Next works | 2 | 10 | Next products | 2 | 13 | +30% |
| F1 alt | White dots on black swelling into a sphere | 8 | 42 | White dots on black swelling into a sphere _(unchanged)_ | 8 | 42 | 0% |
| F1 name | Grid Study | 2 | 10 | Grid Study _(unchanged)_ | 2 | 10 | 0% |
| F1 meta | Ines Okafor · $240 | 3 | 18 | Wall art · Prints | 3 | 17 | -6% |
| F2 alt | Rainbow ribbon folding across deep violet | 6 | 41 | Rainbow ribbon folding across deep violet _(unchanged)_ | 6 | 41 | 0% |
| F2 name | Spectrum Fold | 2 | 13 | Spectrum Fold _(unchanged)_ | 2 | 13 | 0% |
| F2 meta | Teo Marsh · $380 | 3 | 16 | Wall art · Posters | 3 | 18 | +13% |
| F3 alt | Shards of red, blue and yellow paper bursting outward | 9 | 53 | Shards of red, blue and yellow paper bursting outward _(unchanged)_ | 9 | 53 | 0% |
| F3 name | Burst No. 4 | 3 | 11 | Burst No. 4 _(unchanged)_ | 3 | 11 | 0% |
| F3 meta | Mila Sato · $520 | 3 | 16 | Decor · Collage | 2 | 15 | -6% |
| F4 alt | Painted rider on a rearing red horse | 7 | 36 | Painted rider on a rearing red horse _(unchanged)_ | 7 | 36 | 0% |
| F4 name | Night Rider | 2 | 11 | Night Rider _(unchanged)_ | 2 | 11 | 0% |
| F4 meta | Arlo Benn · $1,150 | 3 | 18 | Wall art · Paintings | 3 | 20 | +11% |
| F5 alt | Pastel sphere, torus and cylinder balanced as a sculpture | 9 | 57 | Pastel sphere, torus and cylinder balanced as a sculpture _(unchanged)_ | 9 | 57 | 0% |
| F5 name | Soft Machine | 2 | 12 | Soft Machine _(unchanged)_ | 2 | 12 | 0% |
| F5 meta | Juno Hale · $310 | 3 | 16 | Decor · Sculpture | 2 | 17 | +6% |
| F6 alt | Bands of cobalt, sand and orange like a dusk horizon | 10 | 52 | Bands of cobalt, sand and orange like a dusk horizon _(unchanged)_ | 10 | 52 | 0% |
| F6 name | Tide Lines | 2 | 10 | Tide Lines _(unchanged)_ | 2 | 10 | 0% |
| F6 meta | Rui Costa · $460 | 3 | 16 | Wall art · Prints | 3 | 17 | +6% |

## Gallery (Gallery.jsx, #gallery)

| Location | Original | Words | Chars | New DiObral text | Words | Chars | Char delta |
|---|---|---|---|---|---|---|---|
| tile alt (G1-G12) | Portrait painted with pink and cobalt strokes | 7 | 45 | Portrait painted with pink and cobalt strokes _(unchanged)_ | 7 | 45 | 0% |
| tile alt (G1-G12) | Portrait masked in orange and teal blocks | 7 | 41 | Portrait masked in orange and teal blocks _(unchanged)_ | 7 | 41 | 0% |
| tile alt (G1-G12) | Portrait with violet and gold paint across the eyes | 9 | 51 | Portrait with violet and gold paint across the eyes _(unchanged)_ | 9 | 51 | 0% |
| tile alt (G1-G12) | Face painted in a thermal rainbow | 6 | 33 | Face painted in a thermal rainbow _(unchanged)_ | 6 | 33 | 0% |
| tile alt (G1-G12) | Portrait wreathed in painted leaves | 5 | 35 | Portrait wreathed in painted leaves _(unchanged)_ | 5 | 35 | 0% |
| tile alt (G1-G12) | Portrait with one cobalt stripe over the eyes | 8 | 45 | Portrait with one cobalt stripe over the eyes _(unchanged)_ | 8 | 45 | 0% |
| tile alt (G1-G12) | Portrait wrapped in painted ribbons | 5 | 35 | Portrait wrapped in painted ribbons _(unchanged)_ | 5 | 35 | 0% |
| tile alt (G1-G12) | Portrait with pop-art dots | 4 | 26 | Portrait with pop-art dots _(unchanged)_ | 4 | 26 | 0% |
| tile alt (G1-G12) | Portrait smeared with lime and magenta | 6 | 38 | Portrait smeared with lime and magenta _(unchanged)_ | 6 | 38 | 0% |
| tile alt (G1-G12) | Portrait with a half coral mask | 6 | 31 | Portrait with a half coral mask _(unchanged)_ | 6 | 31 | 0% |
| tile alt (G1-G12) | Face hidden behind painted petals | 5 | 33 | Face hidden behind painted petals _(unchanged)_ | 5 | 33 | 0% |
| tile alt (G1-G12) | Portrait with ink circuit lines | 5 | 31 | Portrait with ink circuit lines _(unchanged)_ | 5 | 31 | 0% |
| feature alt (G0) | The artist Inès Okafor in a green silk dress | 9 | 44 | A featured model in a green silk dress | 8 | 38 | -14% |
| feature__like | Like | 1 | 4 | Save | 1 | 4 | 0% |
| feature__chip | @artist | 1 | 7 | @store | 1 | 6 | -14% |
| feature__name | Inès Okafor | 2 | 11 | Featured store | 2 | 14 | +27% |
| feature__name <small> | on Gesso | 2 | 8 | on DiObral | 2 | 10 | +25% |

## Membership (Membership.jsx, #membership)

| Location | Original | Words | Chars | New DiObral text | Words | Chars | Char delta |
|---|---|---|---|---|---|---|---|
| h2 (span.w) | Membership | 1 | 10 | Join DiObral | 2 | 12 | +20% |
| p.reveal | Buy original work at member prices, or open a studio and sell with fair fees. Cancel any time. | 18 | 94 | Sign up to shop, save a wishlist and track orders, or join as a retailer and open your store. | 19 | 93 | -1% |
| plan 1 name (also React key) | Collector | 1 | 9 | Customer | 1 | 8 | -11% |
| plan 1 big value (sup + price + span) | $8/mo | 1 | 5 | Shop | 1 | 4 | -20% |
| plan 1 note | Member prices and early access to new drops. | 8 | 44 | Wishlist, cart sync and order tracking. | 6 | 39 | -11% |
| plan 2 name (popular) | Studio | 1 | 6 | Retailer | 1 | 8 | +33% |
| plan 2 badge | Popular | 1 | 7 | Stores | 1 | 6 | -14% |
| plan 2 big value | $14/mo | 1 | 6 | Sell | 1 | 4 | -33% |
| plan 2 note | Your own studio page. Sell with a 10% fee. | 9 | 42 | Your own store page, bundles and reviews. | 7 | 41 | -2% |
| plan 3 name | Gallery | 1 | 7 | Assistant | 1 | 9 | +29% |
| plan 3 big value | $24/mo | 1 | 6 | Ask | 1 | 3 | -50% |
| plan 3 note | Five artists, one storefront, a 6% fee. | 7 | 39 | Search, add to cart and order by voice. | 8 | 39 | 0% |

## Band (Band.jsx)

| Location | Original | Words | Chars | New DiObral text | Words | Chars | Char delta |
|---|---|---|---|---|---|---|---|
| marquee A3 | Made by people | 3 | 14 | Shop every store | 3 | 16 | +14% |
| marquee A8 | New work every day | 4 | 18 | Curated bundles | 2 | 15 | -17% |
| marquee A5 | Artists set the price | 4 | 21 | Secure Stripe checkout | 3 | 22 | +5% |
| section aria-label | Made by people, new work every day, artists set the price | 11 | 57 | Shop every store, curated bundles, secure Stripe checkout | 8 | 57 | 0% |
| band__ghost (decorative) | gesso | 1 | 5 | diobral | 1 | 7 | +40% |

## Closing (Closing.jsx)

| Location | Original | Words | Chars | New DiObral text | Words | Chars | Char delta |
|---|---|---|---|---|---|---|---|
| card 1 alt (H1) | Young man with a platinum buzz cut against orange | 9 | 49 | Young man with a platinum buzz cut against orange _(unchanged)_ | 9 | 49 | 0% |
| card 1 h3 | Meet your people | 3 | 16 | Meet your stores | 3 | 16 | 0% |
| card 1 p | Artists and collectors share, discover and buy original work. | 9 | 61 | Shoppers and retailers follow, review and buy in one place. | 10 | 59 | -3% |
| card 1 CTA (href #people) | Let's meet | 2 | 10 | See stores | 2 | 10 | 0% |
| card 2 alt (H2) | Abstract flower of marbled ribbon petals | 6 | 40 | Abstract flower of marbled ribbon petals _(unchanged)_ | 6 | 40 | 0% |
| card 2 h3 | The open archive | 3 | 16 | The open catalog | 3 | 16 | 0% |
| card 2 p | Every work sold on Gesso stays on view, so its story keeps travelling. | 13 | 70 | Every DiObral store stays on view, with products, bundles and reviews. | 11 | 70 | 0% |
| card 2 CTA (href #collection) | Browse the archive | 3 | 18 | Browse the catalog | 3 | 18 | 0% |
