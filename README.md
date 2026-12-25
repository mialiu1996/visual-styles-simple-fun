# visual-styles:simple-fun

A Codex skill for artist sites, portfolios, and cultural websites. It adapts the Ölme musician site’s poster-scale type, bold colour fields, tactile galleries, and scroll transitions.

![Mara Vale’s portrait ripples toward the right while the studio biography stays in place.](demo/liquid-scroll.jpg)

## Install in Codex

Clone this repository. For a private repository, use a GitHub account that has access.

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

## Try the visual example

Open [`demo/index.html`](demo/index.html) from your local clone in a browser. On GitHub, you can also download the HTML file from its file view and open it locally. Its fonts, photo, styling, and scripts are embedded, so it works offline.

**Mara Vale** is a fictional printmaker’s portfolio with a cream studio section, orange print gallery, and blue footer. On a laptop or desktop, scroll past **Into the studio** to see the wide portrait ripple, shrink, and float beside the biography. Scroll back to reverse it. Click a print to open its details. On narrow or short screens, and when reduced motion is enabled, the portrait stays above the text.

## What’s in the repo

- [Skill instructions](skills/visual-styles-simple-fun/SKILL.md) cover when to use the style and how to adapt it.
- [Design system](skills/visual-styles-simple-fun/references/design-system.md) includes palette, typography, spacing, and reference screenshots.
- [Motion guide](skills/visual-styles-simple-fun/references/motion.md) explains the liquid crop, sticky portrait, hero-to-header handoff, and horizontal gallery.
- [Standalone demo](demo/index.html) is an interactive example of the skill.
