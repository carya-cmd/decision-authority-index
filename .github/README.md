<a href="https://carya-cmd.github.io/decision-authority-index/demos.html"><img src="https://raw.githubusercontent.com/carya-cmd/decision-authority-index/main/.github/on-human-modeling.png" width="100%" alt="On Human Modeling · Decision Authority Index by Alexandra Cary. Try nine demos."></a>

<p align="center">
  <a href="https://github.com/carya-cmd/decision-authority-index/blob/main/docs/data/editions.csv"><img src="https://raw.githubusercontent.com/carya-cmd/decision-authority-index/main/.github/badges/source.svg" alt="Nine original Decision Authority Index reports and page counts" height="21"></a>
  <a href="https://orcid.org/0009-0008-2399-5510"><img src="https://raw.githubusercontent.com/carya-cmd/decision-authority-index/main/.github/badges/author.svg" alt="Alexandra Cary · ORCID 0009-0008-2399-5510" height="21"></a>
  <a href="https://github.com/carya-cmd/decision-authority-index/blob/main/README.md#citation-and-related-work"><img src="https://raw.githubusercontent.com/carya-cmd/decision-authority-index/main/.github/badges/terms.svg" alt="Rights reserved in original material. See terms and exceptions." height="21"></a>
  <a href="https://github.com/carya-cmd/decision-authority-index/releases/tag/v1.1.0"><img src="https://raw.githubusercontent.com/carya-cmd/decision-authority-index/main/.github/badges/version.svg" alt="Latest published release v1.1.0" height="21"></a>
  <a href="https://github.com/carya-cmd/decision-authority-index/actions/workflows/verify.yml"><img src="https://github.com/carya-cmd/decision-authority-index/actions/workflows/verify.yml/badge.svg?branch=main" alt="Verification status on main" height="21"></a>
</p>

**Try it in 30 seconds** · [Try the checkout](https://carya-cmd.github.io/decision-authority-index/checkout-fraud.html) · [One-page guide](https://carya-cmd.github.io/on-human-modeling/guide.html) · [Cite v1.1.0](https://github.com/carya-cmd/decision-authority-index/blob/v1.1.0/CITATION.cff)

Reserve the item during review. Is the original price still available?

From the project root with Python 3.9+ and Node.js 18+, check 904 ratings and 112 scenario combinations offline.

```sh
python3 -B check.py && node test.js
```

[Expected results](https://github.com/carya-cmd/carya-cmd/blob/main/REPLICATION.md#reproduce-a-result) · [Checksums](https://github.com/carya-cmd/decision-authority-index/blob/main/SHA256SUMS) · [Interactive Research Lab](https://carya-cmd.github.io/on-human-modeling/)

**Topics** · AI governance · decision authority · human oversight · AI accountability

**Who decides, and who can undo it?**

You pass the fraud check. The last pair of shoes has already sold. [Reserve the item during review](https://carya-cmd.github.io/decision-authority-index/checkout-fraud.html?delay=2&stock=1&price=0), then let the price change. What would it take to restore the original offer?

The *Decision Authority Index* links nine interactive exercises to nine published reports. The dataset covers **904 public disclosure ratings across 226 provider entries**. Each entry concerns one provider in one edition. The ratings describe what the reviewed materials disclose. The scenarios are fictional.

## Choose a decision

| Interactive demo | What changes | Published report |
|---|---|---|
| [Who Approved This Price?](https://carya-cmd.github.io/decision-authority-index/ai-pricing.html) | The rate a hotel may post without a fresh approval | [1 · AI pricing](https://www.witmark.ai/dai-1-ai-pricing.pdf) |
| [Who Rejected You?](https://carya-cmd.github.io/decision-authority-index/ai-hiring.html) | Whether the employer reads the application | [2 · AI hiring](https://www.witmark.ai/dai-2-ai-hiring.pdf) |
| [Can You Still Get the Apartment?](https://carya-cmd.github.io/decision-authority-index/tenant-screening.html) | How far a corrected screening report travels | [3 · Tenant screening and leasing](https://www.witmark.ai/dai-3-tenant-screening.pdf) |
| [What Survives Delete?](https://carya-cmd.github.io/decision-authority-index/ai-assistant-memory.html) | What an assistant can remember or send | [4 · AI assistants and companions](https://www.witmark.ai/dai-4-assistants-companions.pdf) |
| [Prove You Wrote It](https://carya-cmd.github.io/decision-authority-index/ai-detection.html) | Whether a writing flag survives a successful challenge | [5 · AI detection and proctoring](https://www.witmark.ai/dai-5-detection-proctoring.pdf) |
| [Who Denied Your Claim?](https://carya-cmd.github.io/decision-authority-index/health-insurance-claims.html) | Who can deny payment before the documents arrive | [6 · Health insurance](https://www.witmark.ai/dai-6-health-insurance.pdf) |
| [Who Moved You Back?](https://carya-cmd.github.io/decision-authority-index/queue-priority.html) | How priority alerts affect an unflagged ticket | [7 · Triage and placement](https://www.witmark.ai/dai-7-who-gets-seen-first.pdf) |
| [Can You Still Buy It?](https://carya-cmd.github.io/decision-authority-index/checkout-fraud.html) | Whether a fraud review preserves the item and price | [8 · Checkout fraud](https://www.witmark.ai/dai-8-mistaken-for-a-thief.pdf) |
| [Where the Correction Stops](https://carya-cmd.github.io/decision-authority-index/) | What proves the lender considered the corrected record | [9 · Corrections across institutions](https://www.witmark.ai/dai-9-they-fixed-your-record.pdf) |

## Follow a correction through edition nine

[Open the credit file example](https://carya-cmd.github.io/decision-authority-index/?provider=experian#trace). The entry scores 8/8. Can you tell whether a lender reconsidered an earlier decision? [Inspect the four rated questions](https://github.com/carya-cmd/decision-authority-index/blob/main/METHOD.md#inspect-a-row) and compare them with the separate question about verification.

| What the reviewed materials documented | Entries out of 25 |
| --- | ---: |
| Some indication of a correction, including partial accounts | 19 |
| A route back to at least some earlier recipients | 3 |
| Someone named to check whether the recipient reconsidered | 0 |

These counts address separate questions about the same 25 entries in November 2026. They do not track individual disputes. [Read the report](https://www.witmark.ai/dai-9-they-fixed-your-record.pdf#page=4) · [Inspect the definitions](https://github.com/carya-cmd/decision-authority-index/blob/main/METHOD.md#where-the-correction-stops)

## Share a scenario

In editions one through eight, **Copy scenario link** creates a public link with just the three option numbers. For example, [move two tickets to the front](https://carya-cmd.github.io/decision-authority-index/queue-priority.html?flag=1&move=0&pace=1) and compare the wait with [showing the same alerts without moving anyone](https://carya-cmd.github.io/decision-authority-index/queue-priority.html?flag=1&move=1&pace=1). In edition nine, share a link to a particular provider.

## Use the data

| Resource | Contents |
|---|---|
| [Ratings CSV](https://github.com/carya-cmd/decision-authority-index/blob/main/docs/data/ratings.csv) | 226 provider entries, 904 component ratings, scores and links to the relevant PDF pages |
| [Corrections CSV](https://github.com/carya-cmd/decision-authority-index/blob/main/docs/data/corrections.csv) | 25 ninth-edition entries with sectors, qualifications and the unscored findings |
| [Edition register](https://github.com/carya-cmd/decision-authority-index/blob/main/docs/data/editions.csv) | Nine source reports, review months and research questions |
| [JSON](https://github.com/carya-cmd/decision-authority-index/blob/main/docs/data/index.json) | All three tables in one file |
| [Method and field definitions](https://github.com/carya-cmd/decision-authority-index/blob/main/METHOD.md) | Scoring, evidence limits, editions, provenance and correction policy |

Some providers appear in several editions. A score for a hiring tool and a score for a credit file answer different questions.

## Reproduce the results

[Download v1.1.0](https://github.com/carya-cmd/decision-authority-index/archive/refs/tags/v1.1.0.zip), extract it and open `docs/demos.html`. The demos, explorer and worksheet work offline. To reproduce the calculations, use Python 3.9 or later. To check the interactive rules, use Node.js 18 or later.

```sh
python3 check.py
node test.js
```

The first command recalculates the scores and compares the CSV, JSON and browser data. The second tests all 112 combinations across the first eight exercises. Neither test measures a provider’s behavior. [Full instructions](https://github.com/carya-cmd/decision-authority-index/blob/main/README.md#reproduce-the-results)

## Citation and related work

Cary, Alexandra (2026). *[Decision Authority Index. Nine interactive demos and the public disclosure dataset](https://github.com/carya-cmd/decision-authority-index/releases/tag/v1.1.0)*, version 1.1.0. For individual findings, cite the [original report, edition and page](https://github.com/carya-cmd/decision-authority-index/blob/main/docs/data/editions.csv).

[Witness Mark](https://www.witmark.ai/) · [Sources and correction policy](https://github.com/carya-cmd/decision-authority-index/blob/main/METHOD.md#reproducibility-and-corrections)

© 2026 Alexandra Cary. All rights reserved except where separately stated. [Font licenses](https://github.com/carya-cmd/decision-authority-index/tree/main/docs/fonts) and third-party terms remain in effect.

<p align="center">
  <strong><a href="https://carya-cmd.github.io/decision-authority-index/demos.html">Try nine demos</a></strong> &nbsp; · &nbsp;
  <a href="https://carya-cmd.github.io/decision-authority-index/explorer.html">Search 226 entries</a> &nbsp; · &nbsp;
  <a href="https://carya-cmd.github.io/decision-authority-index/worksheet.html">Review a disclosure</a> &nbsp; · &nbsp;
  <a href="https://github.com/carya-cmd/decision-authority-index/blob/main/CITATION.cff">Cite v1.1.0</a> &nbsp; · &nbsp;
  <a href="https://carya-cmd.github.io/on-human-modeling/github-research-profile.html">Interactive profile</a> &nbsp; · &nbsp;
  <a href="https://github.com/carya-cmd/carya-cmd/raw/main/Alexandra_Cary_GitHub_Research_Profile.pdf">Profile PDF</a>
</p>

[All 19 experiments and demos](https://carya-cmd.github.io/on-human-modeling/explore.html) · [Research methods](https://github.com/carya-cmd/decision-authority-index/blob/main/METHOD.md) · [Find a paper’s demo](https://github.com/carya-cmd/carya-cmd/blob/main/zenodo/DEMOS.md)

---

<p align="center">
  <strong><a href="https://www.alexandracary.com/">Alexandra Cary</a></strong> &nbsp; · &nbsp;
  <a href="https://orcid.org/0009-0008-2399-5510">ORCID</a> &nbsp; · &nbsp;
  <a href="https://openalex.org/authors/A5159573497">OpenAlex</a> &nbsp; · &nbsp;
  <a href="https://www.alexandracary.com/papers">On Human Modeling</a> &nbsp; · &nbsp;
  <a href="https://github.com/carya-cmd/carya-cmd/raw/main/Alexandra_Cary_GitHub_Research_Profile.pdf">Research profile (PDF)</a>
</p>

<p align="center">
  <a href="https://github.com/carya-cmd/on-human-modeling">Interactive Research Lab</a> &nbsp; · &nbsp;
  <a href="https://github.com/carya-cmd/warrant-handoff-benchmark">Warrant Handoff Benchmark</a> &nbsp; · &nbsp;
  <a href="https://github.com/carya-cmd/judgment-guard">Judgment Guard</a> &nbsp; · &nbsp;
  <a href="https://github.com/carya-cmd/witmark-verifier">Witmark Verifier</a>
</p>
