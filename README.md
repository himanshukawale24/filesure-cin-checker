# CIN & LLPIN Checker

**[Open the live CIN & LLPIN Checker](https://himanshukawale24.github.io/filesure-cin-checker/)**

A browser tool for checking Indian company and LLP identifiers in bulk. Built by [Himanshu Kawale](https://github.com/himanshukawale24) as an independent FileSure assignment.

**Try it locally** — Download the ZIP from GitHub, extract it and open `index.html`. Choose **Try sample**, then **Check IDs**. No installation or account is needed.

## Example batch

```text
L17110MH1973PLC019786
AAA-1234
U12345XX2020PTC123456
```

| Line | Expected result |
| --- | --- |
| 1 | Valid CIN format. Listed public limited company, Maharashtra, incorporated in 1973. Industry code 17110 and registration number 019786. |
| 2 | Valid LLPIN format. State and year cannot be read from this number. |
| 3 | Invalid CIN. The state code XX at positions 7–8 is unrecognised. |

Paste one ID per line. Blank lines are ignored. The checker trims outer whitespace, normalises letter case, flags repeated IDs and preserves input line numbers. Filter results or move through ten rows at a time. CSV export includes all non-empty rows in order, regardless of the current filter. Import registration numbers as text to preserve leading zeros.

## How validation works

| CIN positions | Example | Rule |
| --- | --- | --- |
| 1 | L | L for listed or U for unlisted |
| 2–6 | 17110 | Five industry digits |
| 7–8 | MH | Recognised state or territory code |
| 9–12 | 1973 | Four digits, from 1800 to the browser’s current year |
| 13–15 | PLC | Recognised company classification, including private, public, one-person and government companies |
| 16–21 | 019786 | Six registration digits |

An LLPIN has three letters, a hyphen and four digits. Company listing and company type codes do not apply to LLPs. For malformed input the checker estimates the intended format to give specific guidance.

**Scope** — A valid format does not prove registration, existence or current status. The year range is a plausibility check. Local code lists may miss historical variants or accept aliases. Industry assignments, registration numbers and combinations of fields are not verified against MCA records.

## Technical notes

The page uses HTML, CSS and JavaScript. GSAP animates transitions, Vanta NET uses Three.js for the background and Lenis smooths scrolling. A motion toggle and the system reduced-motion preference control the effects. The application processes entries in memory without a backend. The GitHub version requests pinned animation libraries from jsDelivr. The logo and Geist font are stored locally.

## Verification

Run `node test.cjs` with Node.js 20 or newer. The test reads the decoder from the page and checks the original cases and the validation regressions without external packages. See [review notes](REVIEW.md) for browser tests and AI assistance.

## Sources and credits

- [FIU India reporting manual, CIN format](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70) and [Annual Survey of Industries instructions](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_manual_2022-23.pdf#page=23)
- [FileSure careers](https://careers.filesure.in/) provided the visual reference and wordmark. FileSure branding belongs to its owner. This independent submission is not an official registry service or a FileSure endorsement.
- [Geist font licence](assets/OFL.txt) · [GSAP](https://github.com/greensock/gsap) · [Vanta](https://github.com/tengbao/vanta) · [Three.js](https://github.com/mrdoob/three.js) · [Lenis](https://github.com/darkroomengineering/lenis)

## Reading results

- **Valid** means the format and known codes passed with no advisory flags.
- **Needs review** means the structure passed, but the industry code, registration number or LLPIN suffix is all zeros, or the listed marker appears with a private classification (PTC, FTC, OPC, GAT or ULT). These are conservative review prompts. The CSV retains a true format result and records the warnings separately.
- **Invalid** includes incomplete IDs. A missing hyphen in an otherwise complete LLPIN gets a single correction suggestion. The checker never applies a correction automatically.

The [2024–25 ASI manual, section 3.3.3.1](https://mahaces.maharashtra.gov.in/files/survey/ASI%20Manual%202024-25.pdf#page=25) is the reference for FLC and FTC. Both refer to foreign companies incorporated in India, public limited and private limited respectively.
