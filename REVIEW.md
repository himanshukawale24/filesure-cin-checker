# Review notes

## Design and AI assistance

Himanshu supplied the assignment, reviewed the first design, requested GSAP, Vanta and Lenis, then asked for closer alignment with FileSure’s colours and wordmark. ChatGPT and Codex assisted with research, implementation, test generation and browser checks.

The initial design used navy and teal. After review, the interface adopted the lavender, rust and slate colours from FileSure’s careers stylesheet and its Geist typeface. The animated network stays behind the input area. The white input panel stays opaque during its entrance so numbers remain readable.

## Reproduce the checks

| Scenario | Expected behaviour |
| --- | --- |
| Empty input or blank lines | Check IDs stays disabled. |
| Try sample | Four rows, three valid formats and one unknown state code. |
| Paste aaa-1234 twice on separate lines | Both rows remain. The second points to the first. |
| Enter X12345XX9999XYZ12345X | The result reports listing, state, year, type and registration errors together. |
| Paste 5,000 rows of aaa-1234, then U12345MH2020PTC123456 and =bad | 5,002 total, 5,001 valid formats, one invalid, 4,999 repeated. Page 2 opens and CSV export downloads the full batch. |
| Clear | Results disappear and Check IDs becomes disabled. |

The automated decoder cases run separately from the browser checks. The standalone build was exercised in Chromium at 360 and 1280 CSS pixels with reduced motion on the smaller viewport. The browser checks covered the sample, the long batch, pagination, download and clearing. This is viewport testing, not physical-device testing.

Before sharing a live URL, repeat the sample on the hosted page and verify that the font, logo and scripts load under the repository path.

## Validation review

| Test input | Result |
| --- | --- |
| L17110MH | Incomplete CIN, 8 of 21 characters. |
| AAA1234 | A single missing-hyphen diagnostic suggests AAA-1234. |
| U01500UT2024PTC017799 | Uttarakhand, private limited. |
| L00000MH2000OPC000000 | Format matches. Review industry, listing and registration together. |

The [18 October 2026 registry snapshot](https://huggingface.co/datasets/companies-directory/india-companies-official) is a third-party copy, not a live MCA lookup. Of 3,192,604 rows, 3,192,528 matched the CIN character pattern. Within those, 6,729 UT rows and 13,381 UR rows had Uttarakhand in the address region. The address region alone is not the registered state. A [separate company record](https://www.thecompanycheck.com/company/maharishi-three-worlds-education-private-limited/U01500UT2024PTC017799) confirms UT with RoC Uttarakhand.

Among matching rows, 581 had industry code 00000, four had registration number 000000, and 25 paired L with PTC. Observed values can include historical records or data errors. These counts support flagging unusual values without asserting invalid registration. The LLPIN suffix warning is a separate precaution. No registry dataset is bundled or queried by the page.
