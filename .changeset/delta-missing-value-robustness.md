---
'@evidence-dev/core-components': patch
---

Delta: render the blank placeholder for missing/non-numeric values instead of throwing

A `Delta` (or a `contentType=delta` table column) given a `null`, `NaN`, or other non-numeric value — e.g. a `weightedMean` over a zero-weight group, or `aggregateColumn`'s non-numeric `'-'` sentinel — previously threw `value must be a number`, surfacing as an error in the cell. A missing value isn't an error:

- It now renders the blank placeholder (no thrown error / error badge).
- The +/- symbol is suppressed when the value is missing.
- A missing value is treated as **neutral** status, so it isn't mis-classified as "negative" (`null` coerces to `0`, which fell under `neutralMin`) and tinted a misleading color.

Also: `weightedMean(data, valueCol, weightCol)` now returns `null` (instead of `0`) when the total weight is `0`, since a zero-weight group has no meaningful weighted mean and `0` would render as a real, colorable value.
