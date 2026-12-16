# Workbench

A theme for [Kosatka](https://github.com/kosatka-cms/kosatka): a
workshop's catalogue without a cart - furniture made to order or in
stock, ordered with a form. Warm paper with a faint grid, ink-dark lines,
a red accent. On the front page the pieces stand in a line at true scale
beside a person 175 cm tall, each drawn from its drawing; then the
sections, the new pieces, how the workshop works, the woods as swatches
and a dark order band. The catalogue has its filters beside the cards
with the number of pieces each option finds and the woods' swatches. A
piece's page: the gallery, the price, its series' other sizes as
buttons, its finishes to choose from (the one chosen goes into the order
form), its drawings at one scale with the person and its dimensions,
its figures, the order box, more of its series and what goes with it.
Commissioner and JetBrains Mono, square corners.

![Workbench](https://raw.githubusercontent.com/kosatka-cms/kosatka-theme-workbench/main/static/screenshot.jpg)

## Screenshots

The [demo site](#a-demo-site); a picture opens the whole page.

<table>
  <tr>
    <td width="50%"><a href="docs/screenshots/home.webp"><img src="docs/screenshots/home-preview.webp" alt="The front page"></a><br>The front page: the line-up</td>
    <td width="50%"><a href="docs/screenshots/catalogue.webp"><img src="docs/screenshots/catalogue-preview.webp" alt="The catalogue"></a><br>The catalogue with its filters</td>
  </tr>
  <tr>
    <td><a href="docs/screenshots/piece.webp"><img src="docs/screenshots/piece-preview.webp" alt="A piece made to order"></a><br>A piece made to order: its sizes, finishes and drawings</td>
    <td><a href="docs/screenshots/in-stock.webp"><img src="docs/screenshots/in-stock-preview.webp" alt="A piece in stock"></a><br>A piece in stock</td>
  </tr>
  <tr>
    <td><a href="docs/screenshots/made-to-order.webp"><img src="docs/screenshots/made-to-order-preview.webp" alt="Made to order, cheapest first"></a><br>Made to order, cheapest first</td>
    <td><a href="docs/screenshots/wood.webp"><img src="docs/screenshots/wood-preview.webp" alt="A wood's page"></a><br>A wood's page</td>
  </tr>
  <tr>
    <td colspan="2"><a href="docs/screenshots/phone-home.webp"><img src="docs/screenshots/phone-home-preview.webp" alt="The front page on a phone" width="24%"></a> <a href="docs/screenshots/phone-piece.webp"><img src="docs/screenshots/phone-piece-preview.webp" alt="A piece on a phone" width="24%"></a><br>On a phone: the front page, a piece</td>
  </tr>
</table>

## Install

Kosatka 0.2.6 or newer:

```bash
app theme add https://github.com/kosatka-cms/kosatka-theme-workbench
```

Then commit `themes/` and choose *Workbench* on *Appearance*. See
[Distributing a theme](https://kosatka-cms.github.io/kosatka/themes/distribute/).

The order form is the engine's *Forms* module: a new site has it, on an
older one turn it on on *Modules*. Without it the theme shows everything
else.

More themes for Kosatka: the [themes catalog](https://github.com/kosatka-cms/themes).

## A demo site

The theme comes with a demo site in English (`demo/en.yaml`) and in
Russian (`demo/ru.yaml`): a furniture workshop - 20 pieces in 5
sections, of 5 woods, three series in several sizes, some in stock and
some made to order (these with their finishes), each with its photos,
its drawings from the front and the side, its figures and what goes
with it; the catalogue with its filters, the workshop's pages, an order
form - as on the screenshots. The workshop is made up. The pictures come
with the theme (`demo/images`). On a new site:

```bash
app install -site-name "Shavings" -admin-name admin -admin-email admin@example.com \
  -language en -demo-set workbench
```

Everything it creates is ordinary content, Views and blocks, changed or
deleted in the admin. It sells nothing: an order is a request sent with
the form, and the workshop calls back.

The screenshots above are of it: `python3 scripts/screenshots.py
http://127.0.0.1:8080` (the demo site's address) takes them again into
`docs/screenshots/` - Python 3 and Google Chrome are all it needs.

## A piece's fields

The theme reads a piece's figures from the fields its settings name
(*Appearance → Workbench → Settings*), so any content type and any field
names work; the defaults are the demo site's:

| Setting | Default | What it is |
|---|---|---|
| The content type of the pieces | `item` | its pages get the theme's page of a piece |
| Field: the price | `field_price` | a number; its prefix and suffix ("$", " ₽") are the field's |
| Field: the price is the lowest one | `field_price_from` | yes/no: "from" before the price, "depends on the size and finish" beside it |
| Field: the width, the depth, the height | `field_width`, `field_depth`, `field_height` | numbers, in centimetres: the sizes under a card's name; the height draws the piece to scale |
| Field: the wood | `field_wood` | a taxonomy field: the swatch and the name on a card |
| Field of the terms: their picture | `field_picture` | an image field of the vocabularies: a wood's swatch, a section's photo |
| Field: in stock or made to order | `field_stock` | a list |
| The value of that list for the pieces in stock | `in_stock` | a dark "In stock" badge; any other value shows how long it takes |
| Field: how long it takes to make | `field_lead` | a text ("4-6 weeks"): the badge of a piece made to order |
| Field: the article number | `field_code` | a text, beside the sizes |
| Field: the drawings | `field_drawing` | pictures, the front first, then the side: cut to the piece's outline on a transparent background, its full height (they are drawn as tall as the height says) |
| Field: the finishes | `field_finishes` | pictures, each named by its description ("Oak, oil and wax"): the finishes to choose from |
| Field: a line under the buttons | `field_note` | a text (other sizes, delivery) |
| The attached View of the sizes of a piece's series | `sizes` | an attachment with the `sizes` template: its pieces' widths as buttons beside the price |
| Field: the series | `field_series` | a taxonomy field |
| The attached View of more of a piece's series | `series` | its title is followed by the series' name ("More from the series Lakeside"), with a link to the series' page beside it |
| The address of the "Order to your size" buttons | `/#w-cta` | the header's and the one under a list that finds nothing; empty - no button |
| A list's filters shown as buttons | `wood stock` | their parameters, space-separated; the others are ticks |
| Logging in and registration in the header | off | |

A field the site hasn't got is left out: a piece without drawings has
no *Dimensions*, one without finishes no choice of them. The photos are
the type's first image field other than the drawings and the finishes;
a piece without a photo has its front drawing on its card.

## Lists

A View's display can choose one of the theme's templates (*Theme
template*). They read the fields of the settings above.

- `lineup` - the pieces in a line at one scale beside a person 175 cm
  tall, each drawn from its first drawing as tall as its height, the
  heights marked on the left; the piece pointed at shows its card under
  the line (on a touch screen the first tap shows it, the next one opens
  the piece). Pieces without a drawing or a height are left out;
- `cards` - cards in rows: the photo with the badge, the name, the
  sizes, the wood with its swatch, the price;
- `tiles` - a View of terms as photos in a row with the name and the
  number of items (the sections);
- `swatches` - a View of terms as square swatches with the name and the
  description (the woods);
- `sizes` - a piece's attachment: the other sizes of its series
  (contextual filters: the series and the section the same as the
  current item's), buttons by width beside the price.

The catalogue - a View page with exposed filters - has its filters on
the left and the number found and the order beside the cards. A filter
of options shows how many pieces each option finds (*Show the number of
items of each option*) and a term's picture (the woods' swatches); the ones the
`button_filters` setting names are buttons. Two text filters labelled
"Width, cm: from" and "Width, cm: to" go side by side under "Width, cm".
The list follows the filters as they change; on a phone they fold
behind a *Filters* button, and the button under them names the number
of pieces the filters chosen find ("Show 5 items") as they change. With
a filter chosen, a link under them clears them all. A list that finds
nothing offers to show the whole list or to order a piece to one's size.

## Regions

The engine's regions, so blocks placed for another theme stay where they
are, and the theme's own:

| Region | Where | What it is for |
|---|---|---|
| *Header* | the header | the main menu; on a phone behind the *Menu* button |
| *Header actions* | the header's end | a phone number |
| *Beside the front page's title* | the front page's head | a text and two buttons |
| *Hero* | under the front page's title | a View with the `lineup` template |
| *Bands* | under the content, a title large | texts ("How we work": a numbered list with the `w-steps` class), Views |
| *Order form* | a dark band at the end of a page; on a piece's page the order box | a text and the form side by side |
| *Footer, under the logo* | the footer | a line about the site |
| *Footer* | the footer's columns | menus and texts |

Use the visibility of a block (*Front page only*, *Specific pages*,
content types) to keep the front page's bands there. A new site gets the
copyright block and a "Powered by Kosatka CMS" block in *Footer bottom
line*; both are ordinary blocks to change or remove on *Blocks*.

## A piece's page

The head: the trail (Home > Catalogue > the piece - a breadcrumb rule of
the pieces' type to the menu's *Catalogue* link, *Structure →
Breadcrumbs*; the demo site has one), the gallery (a picture at a time,
the others in a row, each opening large), the name, the article number
and the sizes, the price, the badge, the series' other sizes, the
finishes, *Order* and *Ask a question* (to the order box, when *Order
form* has blocks) and the line under them. The finish chosen is written as the first line of the order
form's comment. On a phone the price and the *Order* button stay at the
foot of the screen.

Then its text, under the field's label when the field shows it (the
demo's "About the piece"); *Dimensions* - its drawings from the front
and the side at one scale with the person, with the width, the depth and
the height marked; *Specifications* - its other short fields; the order
box under the title "Order: the piece's name"; the attached Views (the
demo's: more of the series, what goes with it - a reference field).

## A section's and a wood's page

The title, and beside it the subscriptions module's *Follow* button, when
the site has the module on. Then the term's description and its pieces
as cards.

## Fonts

Commissioner and JetBrains Mono, with Latin and Cyrillic. They come with
the theme (`static/fonts`, SIL Open Font License 1.1) and the site serves
them: no requests to other servers.

## Translations

The theme's own strings: English, Russian, German and Spanish
(`translations/`).

## License

MIT
