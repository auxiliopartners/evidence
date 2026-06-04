---
'@evidence-dev/component-utilities': patch
'@evidence-dev/core-components': patch
---

Use an en-dash for the missing-value placeholder

Render absent/blank values with an en-dash (`–`) instead of a hyphen-minus (`-`). Typographically a hyphen joins words and breaks lines, whereas a dash is the correct glyph for an omitted value (Butterick, _Practical Typography_; Bringhurst, _The Elements of Typographic Style_).

Affects the null/undefined cell placeholder (`formatValue` / `fallbackFormat`) and the non-numeric / empty aggregate placeholder in table subtotals/totals (`aggregateColumn`). The PR proposes making this configurable; this change moves the hardcoded default to the typographically-correct glyph.
