/**
 * How to cite sigma.js, from the CITATION.cff file at the root of the repository.
 */
import { parse } from "yaml";

import cff from "../../../CITATION.cff?raw";

interface Citation {
  title: string;
  doi: string;
  "date-released": string;
  authors: { "given-names": string; "family-names": string }[];
}

const { title, doi, authors, "date-released": date } = parse(cff) as Citation;
const year = date.slice(0, 4);

export const DOI = doi;
export const DOI_URL = `https://doi.org/${doi}`;

// APA style, like "Jacomy, A., Plique, G., & Simard, B.":
const apaAuthors = authors.map((author) => `${author["family-names"]}, ${author["given-names"][0]}.`);
export const REFERENCE = {
  authors: new Intl.ListFormat("en", { type: "conjunction" }).format(apaAuthors).replace(" and ", " & "),
  year,
  title,
};

export const BIBTEX = `@software{sigmajs,
  author    = {${authors.map((author) => `${author["family-names"]}, ${author["given-names"]}`).join(" and ")}},
  title     = {{${title}}},
  year      = {${year}},
  publisher = {Zenodo},
  doi       = {${doi}},
  url       = {${DOI_URL}}
}`;
