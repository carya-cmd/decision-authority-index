# Decision Authority Index

**Who decides, who can undo it, and how far does a correction travel?**

[**Try Where the Correction Stops**](https://carya-cmd.github.io/decision-authority-index/) · [Search 226 entries](https://carya-cmd.github.io/decision-authority-index/explorer.html) · [Score a disclosure](https://carya-cmd.github.io/decision-authority-index/worksheet.html) · [Cite this work](CITATION.cff)

[Alexandra Cary](https://www.alexandracary.com/) · [On Human Modeling](https://www.alexandracary.com/papers) · [Witness Mark](https://www.witmark.ai/)

A lender declines an application. The credit bureau corrects the file. Who makes sure the lender looks again?

[![Where the Correction Stops. Of 25 providers, 19 indicated some route to correction, three described reaching earlier recipients, and none named who verifies reconsideration.](docs/preview.png)](https://carya-cmd.github.io/decision-authority-index/)

## Try the investigation

1. [Open the credit file example](https://carya-cmd.github.io/decision-authority-index/?provider=experian#trace). Experian received **8/8** on the four disclosure questions. Open the score breakdown. Which question about the earlier decision remains unanswered?
2. [Compare five sectors](https://carya-cmd.github.io/decision-authority-index/). Choose a sector, then a provider. Each entry links to the evidence in the published report.
3. [Change one fact](https://carya-cmd.github.io/decision-authority-index/#try) in a fictional case. A dispatch log, a receipt and a signed second review support different conclusions. A decision can be reconsidered and upheld.

The [ninth edition](https://www.witmark.ai/dai-9-they-fixed-your-record.pdf#page=4) examined public materials in November 2026. The first count includes partial accounts of redress. Each count refers to the same 25 providers. These are separate questions about documentation. The study did not follow individual disputes or measure product performance.

## Use the data

| Resource | Contents |
|---|---|
| [Ratings CSV](docs/data/ratings.csv) | 226 provider entries, 904 component ratings, scores and links to the relevant PDF pages |
| [Corrections CSV](docs/data/corrections.csv) | 25 ninth-edition entries with sectors, qualifications and the unscored findings |
| [Edition register](docs/data/editions.csv) | Nine source reports, review months and research questions |
| [JSON](docs/data/index.json) | All three tables in one file |
| [Method and field definitions](METHOD.md) | Scoring, evidence limits, editions, provenance and correction policy |

An entry is one provider in one edition. Some providers appear in several contexts. Use the criteria for the edition you are reading. A score for a hiring tool and a score for a credit file answer different questions.

## Reproduce the results

[Download the repository](https://github.com/carya-cmd/decision-authority-index/archive/refs/heads/main.zip), extract it and open `docs/index.html` in a browser. The explorer, examples and printable worksheet work offline. They require no account, API key, model or package installation. Report links lead to the published PDFs.

Run the checks locally with Python 3.9 or later, from the extracted folder.

```sh
python3 check.py
```

The check recalculates the 226 totals, compares every edition’s rating counts and point sum, checks source-page references for internal consistency and reproduces **19 / 3 / 0**. It also compares the JSON and offline browser data to the CSV files. The check does not re-evaluate the original disclosures. See [how to inspect a row](METHOD.md#inspect-a-row).

## Read the nine editions

| Edition | Public report | Entries |
|---|---|---:|
| 9 · Corrections | [They Fixed Your Record. Who Fixed the Decision?](https://www.witmark.ai/dai-9-they-fixed-your-record.pdf) | 25 |
| 8 · Checkout fraud | [Mistaken for a Thief: Is the Sale Still Yours?](https://www.witmark.ai/dai-8-mistaken-for-a-thief.pdf) | 25 |
| 7 · Triage and placement | [Who Gets Seen First?](https://www.witmark.ai/dai-7-who-gets-seen-first.pdf) | 25 |
| 6 · Health insurance | [Who Denied Your Claim?](https://www.witmark.ai/dai-6-health-insurance.pdf) | 25 |
| 5 · Detection and proctoring | [Guilty Until Proven Human](https://www.witmark.ai/dai-5-detection-proctoring.pdf) | 26 |
| 4 · Assistants and companions | [The Confidant with a Disclaimer](https://www.witmark.ai/dai-4-assistants-companions.pdf) | 25 |
| 3 · Tenant screening | [Who Decided You Can’t Live Here?](https://www.witmark.ai/dai-3-tenant-screening.pdf) | 25 |
| 2 · Hiring | [The Unauthored Rejection](https://www.witmark.ai/dai-2-ai-hiring.pdf) | 25 |
| 1 · Pricing | [Nobody Approved This Price](https://www.witmark.ai/dai-1-ai-pricing.pdf) | 25 |

## Citation and related work

Cary, Alexandra (2026). *Decision Authority Index. Where the Correction Stops and the nine-edition disclosure dataset*, version 1.0.0. [GitHub](https://github.com/carya-cmd/decision-authority-index). For an individual finding, also cite its report, edition and page.

[Judgment Guard](https://github.com/carya-cmd/judgment-guard) tests whether a model follows the person with authority to decide. [Witmark Verifier](https://github.com/carya-cmd/witmark-verifier) checks the structure of a claim and its supporting record.

Copyright © 2026 Alexandra Cary. All rights reserved except where separately stated. The bundled typefaces carry their own [licenses](docs/fonts/). The linked reports and third-party materials retain their existing terms.
