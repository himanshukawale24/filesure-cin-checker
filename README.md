# FileSure · CIN & LLPIN Checker

Private review demo. Download the repository ZIP, extract it and open index.html in a browser. No build or account required. Choose **Try sample** and then **Check IDs**. No Pages deployment is configured by this project.

The browser processes identifiers locally. The page loads pinned versions of GSAP, Three.js, Vanta NET and Lenis from jsDelivr. Validation works without those effects. Use the motion toggle to pause them. The page respects reduced motion.

## Scope

- A CIN has a listing letter, five industry digits, two state letters, a four-digit year, three company type letters and six registration digits. The demo checks a local list of common and historical codes and uses 1800 through the current year as a plausibility range.
- An LLPIN uses three letters, a hyphen and four digits. An LLPIN alone cannot give the incorporation year or state.
- This is a format check only. Registry existence, current status, actual industry assignments and compatibility between fields are unverified. Unusual or historical codes may need manual review.
- Empty lines are ignored. Outer whitespace and ASCII case are normalised. CSV exports include all rows, even when filtered. Import identifiers and registration numbers as text to preserve leading zeros.

## Review checks

Try the sample for three valid formats and an invalid state. Repeat a lower-case ID with spaces to check duplicate line references. Paste more than ten rows to exercise pagination. Clear the list and check that results disappear.

## References

[FIU India reporting manual, CIN validation](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70) · [Annual Survey of Industries instructions](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_manual_2022-23.pdf#page=23) · [GSAP](https://github.com/greensock/gsap) · [Vanta](https://github.com/tengbao/vanta) · [Lenis](https://github.com/darkroomengineering/lenis)
