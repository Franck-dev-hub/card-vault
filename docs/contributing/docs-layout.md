---
name: docs-layout
description: "How `docs/` is laid out: one idea per note, an index per folder, decisions with Revisit if."
related:
  - dependency-updates.md
  - dev-commands.md
---

# Docs layout

`docs/` is a Zettelkasten: small notes, one idea each, reached through indexes.

- `docs/index.md` at the top, then one `index.md` per folder, one line per child:
  `- [name](name.md): description. Open before <when>.`
- A folder holds notes or subfolders, never both.
- A note's file name is its `name`.\
  Its frontmatter holds `name`, a `description` of 100 characters at most, and `related:` when
  needed.
- A note links other notes only in `related:`, with relative paths.\
  A link to a file outside `docs/` stays in the text.
- A rule lives in one note: the others link it.

## Decisions

A decision is a note in the folder of its subject, edited in place when the choice changes.\
It gives the current choice, then `## Why`, with the options set aside, then `## Revisit if`: the
conditions that would make another option better.\
To list them: `grep -rl '^## Revisit if' docs/`.

## Writing

- One sentence per line, a trailing `\` when the next sentence continues the paragraph.
- 100 characters per line at most: a longer sentence wraps onto the next line.\
  Tables, code blocks, headings and badge lines are not wrapped.
- No ticket number, no date, no link to the tracker: what the reader needs is written here.
