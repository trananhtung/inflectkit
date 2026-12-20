# Changelog

## 0.2.0 - 2026-12-20

This release changes the output of `pluralize` and `singularize` for many words
that 0.1.0 got wrong ([#6](https://github.com/trananhtung/inflectkit/issues/6)).
Review the list below if you store inflected names, such as table names.

### Fixed

- `singularize` no longer strips the final `s` of singular words: `status`, `bus`,
  `alias`, `virus`, `octopus`, `axis`, `basis`, `campus`, `bonus`, `census`, `atlas`,
  `canvas`, and every word ending in `-sis` or `-itis`.
- The mouse/louse rules only match those two words. `police`, `slice`, `chalice`
  and `blouse` are no longer rewritten to `polouse`, `slouse`, `chalouse` and `blice`.
- `singularize("taxes")` is `"tax"`, not `"taxis"`.
- Irregulars and uncountables apply to the last word of a snake_case, kebab-case
  or CamelCase compound: `old_man → old_men`, `SalesPerson → SalesPeople`,
  `tableize("GrandChild") → "grand_children"`, `classify("sales_people") → "SalesPerson"`.
- `person`, `man` and `child` apply inside closed compounds: `woman → women`,
  `salesperson → salespeople`, `grandchild → grandchildren`. Look-alikes such as
  `human`, `German`, `shaman`, `specimen` and `regimen` inflect regularly.
- Plural input is left alone by `pluralize`: `women`, `data`, `media`, `octopi`,
  `mice`, `oxen`, `criteria`.
- `meta_analyses` singularizes to `meta_analysis` (was `meta_analyasis`).

### Changed

- `pluralize("index")` is `"indices"`, matching ActiveSupport. `singularize("indexes")` still returns `"index"`.
- `pluralize("campus")`, `bonus`, `census`, `chorus`, `circus`, `atlas`, `canvas` and similar now add `-es` instead of returning the word unchanged.
- The generic `-um → -a` and `-a → -um` rules are gone, because they turned
  `quota` into `quotum` and `pizzeria` into `pizzerium`. Latin pairs are now explicit irregulars:
  `datum/data`, `medium/media`, `bacterium/bacteria`, `curriculum/curricula`,
  `memorandum/memoranda`, `stratum/strata`, `addendum/addenda`, `erratum/errata`,
  `millennium/millennia`, `symposium/symposia`, `criterion/criteria`, `phenomenon/phenomena`.
  Other `-um` words take `-s` (`stadium → stadiums`). Use `addIrregular` to restore a Latin plural.
- New irregulars: `genus/genera`, `corpus/corpora`, `radius/radii`, `dormouse/dormice`, `titmouse/titmice`.
- `cow` pluralizes to `cows`, not `kine`.
- `police` is uncountable.
- `pluralize` of words ending in `-axis` other than `axis` (for example `taxis`) no longer rewrites them to `-axes`.

### Build

- Dev dependencies updated: jest 30, tsup 9, TypeScript 6. The package still has no runtime dependencies.
- CI runs on Node 22 and 24. Node 20 is end-of-life and tsup 9 does not support it.

## 0.1.0

Initial release.
