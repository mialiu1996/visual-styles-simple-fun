# The Ölme design system

These examples come from Jakob Ulmestrand's musician site. Use the relationships between colors, type, and layouts when adapting the style. The palette values and measurements below describe the source design.

## Color

| Role | Surface | Foreground | Application |
| --- | --- | --- | --- |
| Work and contact | Orange `#FF5A00` | Ink `#27241A` or near-black `#101010` | Project browsing, navigation in that section, collaboration footer |
| Events | Electric blue `#302CFF` | White `#FFFFFF` | Schedule and archive, with a deeper blue for active rows |
| Biography | Cream `#FFEEBB` | Ink `#27241A` | Reading surface for the biography and matching header |
| Stage | Darkened photography or near-black `#101010` | Orange accents | Opening performance, display name, video or feature detail |

Use section backgrounds as large, clean blocks. Treat hover, focus, and open states as distinct cues alongside color. Check contrast against the actual image or video behind navigation and text.

## Typography and spacing

- **Display:** Anton at regular weight for the oversized name, section headlines, and footer wordmark. Tight leading and a little negative tracking keep a long name compact. Base the clamp on the available width and measure long words before clipping or animating them.
- **Reading:** Inter for navigation, biography, lineups, venue details, credits, and actions. The Ölme biography uses up to `37ch` at roughly `1.125rem` to `3rem`, scaling with viewport width, with `1.25` line-height. Use that as a starting point for large editorial copy and set the measure for the actual text.
- **Identity:** A small handwritten mark gives the header a personal touch next to plain uppercase navigation. Use a compact menu where the labels become crowded and keep the active section identifiable.
- **Gutters:** The site uses `clamp(16px, 2.4vw, 48px)` across the header and content. Wide layouts keep a shared left edge. Photo and color fields can bleed while the text stays aligned to that edge.

## Components and visual examples

### Opening stage

![The opening stage with an oversized orange name over a darkened performance still](images/hero.jpg)

Anchor the composition with a single name and an impactful image. A small signature and simple navigation leave room for the name to fill the stage. Fit the heading and keep any overlapping foreground text legible across different crops.

### Work and events

![An orange project section with compact ensemble cards and lineup details](images/projects.jpg)

![A row of disc-shaped recordings on the orange Projects surface](images/gallery.jpg)

Give each ensemble or project a clear title and a useful description. Short, structured metadata such as musician and instrument pairs makes similar entries easy to compare. Let a tactile gallery carry most of the expressive shape while the surrounding text stays orderly.

![A blue events section with divider lines, dates, and venues](images/events.jpg)

Use ruled rows and simple directional icons to make a schedule scan quickly. Put dates beside venues and let long labels wrap. Use an actual button, link, or disclosure control for every action.

### Biography

![The portrait moving right with curved edges above the biography](images/portrait-transition.jpg)

![The portrait settled as a rectangle beside the left-aligned text](images/portrait-settled.jpg)

Start with a wide photograph. Give it a distinct crop when it settles beside the copy. Leave the biography anchored to the gutter, with a comfortable gap to the settled image and enough space for both to clear the footer. The personality comes from the material, scale, and transition, so the reading surface can remain quiet.

The screenshots are reference material for design decisions. Use media from the target project for its public pages.
