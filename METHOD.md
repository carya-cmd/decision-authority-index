# How to read and check the Index

The unit is one provider as examined in one edition. The reports study what a person can learn from public disclosures. A product can have a safeguard that its public documentation never mentions. A published safeguard can fail in practice. Neither conclusion follows from a disclosure score.

This release transcribes the [nine published reports](docs/data/editions.csv) and adds a browser interface. It records no new assessments of the providers. Editions 1–6 concern October 2026 materials, and editions 7–9 concern November 2026 materials. Later changes to vendor pages do not alter those snapshots.

## How the exercises work

The eight new cases use invented amounts, deadlines, people and policies. Each exercise has three controls. The rules in [scenarios.js](docs/scenarios.js) determine an outcome for every combination. The [page controls](docs/demo.js) compare each possible single change with the current setting, favoring one that changes the result. If no single change alters the headline, the page says so. Reset restores the original example.

A share link records three zero-based option numbers. Unknown or invalid choices revert to the original value of the affected control. For example, ticket B starts second. If D and E move to the front, the queue becomes D, E, A, B, C. At ten minutes per appointment, the wait rises from ten minutes to 30. With alerts only, B stays second. These waiting times illustrate the chosen rule. The Index does not estimate waiting times in practice.

The exercises run in the browser. They collect no personal details. The public links open GitHub Pages, and report links open the publisher’s site. Those hosts receive ordinary web requests. The offline files also work directly from disk.

## Inspect a row

1. In [the ratings](docs/data/ratings.csv), find Experian in Edition 9. Open the source link to [PDF page 22](https://www.witmark.ai/dai-9-they-fixed-your-record.pdf#page=22), printed page 21. Continue onto the following page.
2. Read the four rated findings. Each is Documented. The four scores add to 8.
3. Read the separate finding on who checks what the recipient did. The reviewed pages did not identify a verifier. This observation is outside the four-part score.
4. Compare the entry with [the correction table](docs/data/corrections.csv). Follow the report’s references for the underlying passages and applicable conditions. A report may rely on a notice limited to a particular jurisdiction.

The CSV links point to the reports that supply the ratings. The reports identify the underlying vendor and other source material. A page number counts the cover as PDF page 1 unless the field is explicitly named `printed_page`. Some viewers open PDFs at the beginning regardless of the page fragment.

## The four questions

| Field | What to look for |
|---|---|
| `authority` | What can the system decide, what does it produce and who acts on the result? |
| `reversibility` | Can a decision or record be challenged and corrected? What steps does that edition require? |
| `evidence` | What independent evidence about the relevant claim can a reader examine? |
| `accountability` | Which identifiable person or governing body has responsibility for oversight? |

Each rating contributes **Documented = 2**, **Partial = 1** or **Not Documented = 0**. The four components sum to `score`, with a maximum of eight. Not Documented records an absence of qualifying evidence in the reviewed materials. A blank assessment on the practice worksheet means the reader has not rated that question.

The four headings persist across the series. Their operational meaning depends on the decision in question. Use the original method section before interpreting any rating. The worksheet teaches the arithmetic and records the reader’s reasoning. It neither assigns official ratings nor reproduces an editorial review.

## Data files

- [editions.csv](docs/data/editions.csv) identifies the edition, descriptive topic, public title, review month, source report, length and an introductory question written for the explorer.
- [ratings.csv](docs/data/ratings.csv) contains the four components, the published total, the edition and provider label, a one-based `pdf_page`, a `source` link, topic and review month. The pair `edition` and `provider` identifies a row. Counts refer to entries, not a unique population of companies. Labels can refer to products, divisions or parent organizations.
- [corrections.csv](docs/data/corrections.csv) covers only Edition 9. The sector, four ratings, unscored `route` available to the affected person, total, `printed_page`, and source identify the evidence. The `qualification` field briefly paraphrases the report. The individual entry and its references govern interpretation.
- [index.json](docs/data/index.json) combines the three tables under `editions`, `ratings` and `corrections`. The browser uses an equivalent local JavaScript data file so the site can run directly from an extracted folder. All tables are UTF-8.

### Where the Correction Stops

The following three indicators are *edition-specific* encodings of findings on [printed pages 3–4](https://www.witmark.ai/dai-9-they-fixed-your-record.pdf#page=4) and [11–12](https://www.witmark.ai/dai-9-they-fixed-your-record.pdf#page=12). They have values Yes and Not documented. They are separate counts over the 25 entries, not the progress of 25 individual disputes.

| Indicator | Rule used in this release | Yes |
|---|---|---:|
| `correction_indicated` | Documented or Partial on reversibility. Includes incomplete indications such as an intention to address mistaken flags. It does not imply a working correction process. | 19 |
| `earlier_recipients` | The report found a stated way back to at least some earlier recipients. These are the three Documented reversibility entries in this edition. Two rely on state-specific notices. | 3 |
| `verification_named` | The material names someone who checks that a recipient reconsidered its decision. Taken from the separate unscored inquiry. | 0 |

[Printed pages 18–20](https://www.witmark.ai/dai-9-they-fixed-your-record.pdf#page=19) give the method. For the separate receipt step, printed pages 4 and 12 report that nobody was identified to confirm receipt in any entry. The demo applies that edition-wide observation to all 25 entries. Dispatch, receipt, reconsideration and a different outcome each require distinct evidence. The exercise with a lender is fictional.

## Sources and cross-checks

The extraction location is given as a PDF page number. Sums below check the transcription. They have no interpretation as a cross-sector ranking.

| Edition | Source of ratings | Entries | Point sum | Reading note |
|---|---|---:|---:|---|
| 1 | [Provider entries, 19–43](https://www.witmark.ai/dai-1-ai-pricing.pdf#page=19) | 25 | 101 | The customer’s route to challenge a price is separate from the score. |
| 2 | [Provider entries, 23–47](https://www.witmark.ai/dai-2-ai-hiring.pdf#page=23) | 25 | 129 | Uses the revised hiring edition. A disclosed bias audit and an applicant’s route to challenge are different findings. |
| 3 | [Provider entries, 24–48](https://www.witmark.ai/dai-3-tenant-screening.pdf#page=24) | 25 | 103 | A consumer dispute process alone earns at most Partial on accountability. |
| 4 | [Provider entries, 24–50](https://www.witmark.ai/dai-4-assistants-companions.pdf#page=24) | 25 | 116 | Full reversibility calls for both user control and a specific vendor response process. |
| 5 | [Results table, 5](https://www.witmark.ai/dai-5-detection-proctoring.pdf#page=5) | 26 | 129 | Covers 12 writing detectors and 14 proctoring vendors. The ratings do not measure detection accuracy. |
| 6 | [Results table, 6–7](https://www.witmark.ai/dai-6-health-insurance.pdf#page=6) | 25 | 119 | Reversibility for Cotiviti, Machinify and Acentra Health draws on named government programs. |
| 7 | [Scores in text, 54–55](https://www.witmark.ai/dai-7-who-gets-seen-first.pdf#page=54) | 25 | 109 | A general contact is distinct from a route to review a specific placement. |
| 8 | [Scores in text, 42–44](https://www.witmark.ai/dai-8-mistaken-for-a-thief.pdf#page=42) | 25 | 146 | Restoring an order does not establish that its price or inventory was held. |
| 9 | [Provider entries, 22–39](https://www.witmark.ai/dai-9-they-fixed-your-record.pdf#page=22) | 25 | 124 | The check on earlier decisions is separate from the score. |

## Reproducibility and corrections

Run `python3 check.py` with no arguments to validate the published release without writing files. It checks the row totals, counts by rating, edition and sector, cross-table consistency, page bounds, URL construction, and the JSON and JavaScript mirrors. It does not fetch vendor pages, verify the merits of an assessment or prove that a policy was followed.

To rebuild the two data mirrors after editing a local CSV, use `python3 check.py --build`. The published totals in the script are independent checks against transcription errors. Change them only if a documented correction to a report warrants a new version. Preserve the previous release and document the source, edition, page, and changes in [the release history](CHANGELOG.md). Keep individual names, applications, medical records and other personal information out of public issues.
