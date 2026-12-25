# visual-styles:simple-fun

A Codex skill for artist sites, portfolios, and cultural websites. It adapts the Ölme musician site’s poster-scale type, bold colour fields, tactile galleries, and scroll transitions.

[![Soft Signal’s lime title over a cobalt gallery with an inflatable sculpture.](docs/assets/preview.jpg)](https://mialiu1996.github.io/visual-styles-simple-fun/)

[Try the Soft Signal demo](https://mialiu1996.github.io/visual-styles-simple-fun/)

## Install in Codex

Clone the public repository.

```sh
git clone https://github.com/mialiu1996/visual-styles-simple-fun.git
cd visual-styles-simple-fun
```

For use across your projects, copy the complete skill folder into your personal skills directory. Run the following in a POSIX shell such as zsh or Bash.

```sh
mkdir -p "$HOME/.agents/skills"
if [ -e "$HOME/.agents/skills/visual-styles-simple-fun" ] || [ -e "$HOME/.codex/skills/visual-styles-simple-fun" ]; then
  printf '%s\n' 'Simple Fun is already installed. Use the existing copy.'
else
  cp -R skills/visual-styles-simple-fun "$HOME/.agents/skills/"
fi
```

To share it with a team, place the same folder under `.agents/skills/` in the target project's repository and commit it there. Codex detects new skills automatically. Restart Codex if the skill doesn’t appear. [Codex skill documentation](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

## Use the skill

Mention `$visual-styles-simple-fun` in your Codex prompt. Give it your content, project assets, and the interactions you want.

> Use $visual-styles-simple-fun to design a portfolio for my ceramics studio. Use my workshop photo for a liquid scroll transition into the biography, and make the collection browsable in a horizontal gallery.

## Soft Signal

Soft Signal is a fictional exhibition for experimental materials and interactive installations. It applies the same design system with a new palette, poster-scale type, and an installation photo that ripples into place beside the exhibition text. The works gallery opens individual details, and the programme expands by date.

Scroll down on a tablet or desktop to see the image change shape, then scroll back to reverse it. On narrow or short screens, and when reduced motion is enabled, the image stays in the stacked layout.

![Mid-scroll, the image curves inward at the edges as it moves above and to the right of the exhibition text.](docs/assets/liquid-scroll.jpg)

To explore the code locally, open [`docs/index.html`](docs/index.html) in your browser from the cloned repository. The CSS, JavaScript, and media are included.

## Original reference

The [Ölme website](https://jakobulmestrand.com/) shows the original design system in context. Look for the poster-scale name on the homepage, recordings framed as CDs in Projects, and the blue event listings.

On the [live About page](https://jakobulmestrand.com/about/), scroll down on a tablet or desktop to see the full-width portrait ripple, shrink, and settle beside Jakob’s biography. Scroll back up to reverse the transition. On small screens and with reduced motion enabled, the image stays above the text.

To try the same effect offline, open [`demo/index.html`](demo/index.html) from your local clone or download the file from GitHub and open it in your browser. This standalone copy contains the original About page’s photo, fonts, typography, and scroll effects. Its links to the rest of the site open the live pages.

## What’s in the repo

- [Skill instructions](skills/visual-styles-simple-fun/SKILL.md) cover when to use the style and how to adapt it.
- [Design system](skills/visual-styles-simple-fun/references/design-system.md) includes palette, typography, spacing, and reference screenshots.
- [Motion guide](skills/visual-styles-simple-fun/references/motion.md) explains the liquid crop, sticky portrait, hero-to-header handoff, and horizontal gallery.
- [Soft Signal example](docs/index.html) shows how the style can be adapted to a new project.
- [Standalone Ölme About page](demo/index.html) lets you try the original liquid scroll transition.
