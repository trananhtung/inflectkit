// ── Default rules (Ruby ActiveSupport compatible) ─────────────────────────────

export interface Rule { regex: RegExp; replacement: string }

/** Singular nouns ending in "s" that take "-es" and must not lose their final "s". */
const SINGULAR_S_WORDS =
  "alias|status|campus|bonus|census|consensus|chorus|circus|walrus|sinus|lotus|plus|minus|" +
  "apparatus|prospectus|nexus|atlas|canvas";

export const DEFAULT_PLURAL: Rule[] = [
  { regex: /$/i,                      replacement: "s" },
  { regex: /s$/i,                     replacement: "s" },
  { regex: /^(ax|test)is$/i,          replacement: "$1es" },
  { regex: /(octop|vir)us$/i,         replacement: "$1i" },
  { regex: /(octop|vir)i$/i,          replacement: "$1i" },
  { regex: new RegExp(`(${SINGULAR_S_WORDS})$`, "i"), replacement: "$1es" },
  { regex: /(bu)s$/i,                 replacement: "$1ses" },
  { regex: /(buffal|tomat)o$/i,       replacement: "$1oes" },
  { regex: /sis$/i,                   replacement: "ses" },
  { regex: /(?:([^f])fe|([lr])f)$/i,  replacement: "$1$2ves" },
  { regex: /(hive)$/i,                replacement: "$1s" },
  { regex: /([^aeiouy]|qu)y$/i,       replacement: "$1ies" },
  { regex: /(x|ch|ss|sh)$/i,          replacement: "$1es" },
  { regex: /(matr|vert|ind|append)(?:ix|ex)$/i, replacement: "$1ices" },
  { regex: /^(m|l)ouse$/i,            replacement: "$1ice" },
  { regex: /^(m|l)ice$/i,             replacement: "$1ice" },
  { regex: /^(ox)$/i,                 replacement: "$1en" },
  { regex: /^(oxen)$/i,               replacement: "$1" },
  { regex: /(quiz)$/i,                replacement: "$1zes" },
];

export const DEFAULT_SINGULAR: Rule[] = [
  { regex: /s$/i,                           replacement: "" },
  { regex: /(ss)$/i,                        replacement: "$1" },
  { regex: /(n)ews$/i,                      replacement: "$1ews" },
  { regex: /(sis|itis)$/i,                  replacement: "$1" },
  { regex: /((a)naly|(b)a|(d)iagno|(p)arenthe|(p)rogno|(s)ynop|(t)he)(sis|ses)$/i, replacement: "$1sis" },
  { regex: /(^analy)(sis|ses)$/i,           replacement: "$1sis" },
  { regex: /([^f])ves$/i,                   replacement: "$1fe" },
  { regex: /(hive)s$/i,                     replacement: "$1" },
  { regex: /(tive)s$/i,                     replacement: "$1" },
  { regex: /([lr])ves$/i,                   replacement: "$1f" },
  { regex: /([^aeiouy]|qu)ies$/i,           replacement: "$1y" },
  { regex: /(s)eries$/i,                    replacement: "$1eries" },
  { regex: /(m)ovies$/i,                    replacement: "$1ovie" },
  { regex: /(x|ch|ss|sh)es$/i,             replacement: "$1" },
  { regex: /^(m|l)ice$/i,                   replacement: "$1ouse" },
  { regex: /(bus)(es)?$/i,                  replacement: "$1" },
  { regex: /(o)es$/i,                       replacement: "$1" },
  { regex: /(shoe)s$/i,                     replacement: "$1" },
  { regex: /(cris|test)(is|es)$/i,          replacement: "$1is" },
  { regex: /^(a)x[ie]s$/i,                  replacement: "$1xis" },
  { regex: /(octop|vir)(us|i)$/i,           replacement: "$1us" },
  { regex: new RegExp(`(${SINGULAR_S_WORDS})(es)?$`, "i"), replacement: "$1" },
  { regex: /^(ox)en/i,                      replacement: "$1" },
  { regex: /(vert|ind)ices$/i,              replacement: "$1ex" },
  { regex: /(matr)ices$/i,                  replacement: "$1ix" },
  { regex: /(quiz)zes$/i,                   replacement: "$1" },
  { regex: /(database)s$/i,                 replacement: "$1" },
];

export const DEFAULT_IRREGULAR: Array<[string, string]> = [
  ["person",  "people"],
  ["man",     "men"],
  ["child",   "children"],
  ["sex",     "sexes"],
  ["move",    "moves"],
  ["zombie",  "zombies"],
  ["foot",    "feet"],
  ["tooth",   "teeth"],
  ["goose",   "geese"],
  ["mouse",   "mice"],
  ["dormouse","dormice"],
  ["titmouse","titmice"],
  ["ox",      "oxen"],
  ["leaf",    "leaves"],
  ["half",    "halves"],
  ["knife",   "knives"],
  ["wife",    "wives"],
  ["life",    "lives"],
  ["elf",     "elves"],
  ["loaf",    "loaves"],
  ["potato",  "potatoes"],
  ["tomato",  "tomatoes"],
  ["cactus",  "cacti"],
  ["focus",   "foci"],
  ["fungus",  "fungi"],
  ["nucleus", "nuclei"],
  ["syllabus","syllabi"],
  ["analysis","analyses"],
  ["diagnosis","diagnoses"],
  ["thesis",  "theses"],
  ["crisis",  "crises"],
  ["genus",   "genera"],
  ["corpus",  "corpora"],
  ["radius",  "radii"],
  ["datum",   "data"],
  ["medium",  "media"],
  ["bacterium","bacteria"],
  ["curriculum","curricula"],
  ["memorandum","memoranda"],
  ["stratum", "strata"],
  ["addendum","addenda"],
  ["erratum", "errata"],
  ["millennium","millennia"],
  ["symposium","symposia"],
  ["criterion","criteria"],
  ["phenomenon","phenomena"],
];

/**
 * Irregulars that also apply as the ending of a closed compound
 * (`"woman"` → `"women"`, `"salesperson"` → `"salespeople"`, `"grandchild"` → `"grandchildren"`).
 * Every other irregular only matches a whole word or the last segment of a
 * snake_case / kebab-case / CamelCase compound.
 */
export const DEFAULT_COMPOUND_IRREGULAR: string[] = ["person", "man", "child"];

/** Words that merely look like a compound of an irregular and therefore inflect regularly. */
export const DEFAULT_COMPOUND_EXCEPTIONS: string[] = [
  "human", "german", "roman", "norman", "ottoman", "shaman", "talisman", "caiman", "cayman",
  "brahman", "dragoman", "hetman", "turkoman", "turcoman", "mussulman", "ataman", "atman",
  "oman", "doberman", "herman",
  "daman", "desman", "dolman", "firman", "leman", "liman", "pullman", "saman", "toman", "zaman",
  "specimen", "regimen", "abdomen", "omen", "acumen", "hymen", "semen", "stamen", "lumen",
  "bitumen", "albumen", "amen", "ramen", "cyclamen", "foramen", "rumen", "gravamen",
  "cerumen", "nomen", "dolmen", "catechumen", "yemen", "culmen", "duramen", "examen",
  "flamen", "germen", "carmen", "legumen", "limen", "numen", "putamen", "tegmen",
];

/** Endings that mark a word as a regular noun even inside a longer word (`"superhuman"`, `"cognomen"`). */
export const DEFAULT_COMPOUND_EXCEPTION_SUFFIX = /(?:human|abdomen|albumen|lumen|nomen|dolmen|flamen)$/;

export const DEFAULT_UNCOUNTABLE: string[] = [
  "equipment", "information", "rice", "money", "species", "series",
  "fish", "sheep", "jeans", "police", "deer", "aircraft", "hovercraft", "spacecraft",
  "crossroads", "headquarters", "offspring", "moose",
  "buffalo", "shrimp", "swine", "trout", "bison", "cod", "salmon",
  "tuna", "news", "politics", "physics", "mathematics", "economics",
];
