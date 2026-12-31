"""Recalculate disclosure scores, verify the transcription and rebuild browser data."""
import argparse
import csv
import json
from pathlib import Path
from collections import Counter

DIR = Path(__file__).resolve().parent / "docs" / "data"
POINTS = {"Documented": 2, "Partial": 1, "Not Documented": 0}
FIELDS = ("authority", "reversibility", "evidence", "accountability")
# Each tuple is (number of entries, total points, counts for each question).
# Counts are in Documented, Partial, Not Documented order.
EXPECTED = [
    (25, 101, (5,20,0), (5,17,3), (0,25,0), (1,17,7)),
    (25, 129, (5,20,0), (3,21,1), (5,19,1), (18,7,0)),
    (25, 103, (2,23,0), (2,23,0), (0,22,3), (6,15,4)),
    (25, 116, (8,17,0), (6,19,0), (3,16,6), (5,20,0)),
    (26, 129, (17,9,0), (1,25,0), (4,22,0), (3,23,0)),
    (25, 119, (7,18,0), (7,18,0), (0,25,0), (5,20,0)),
    (25, 109, (4,21,0), (0,24,1), (3,21,1), (4,21,0)),
    (25, 146, (21,4,0), (15,10,0), (0,25,0), (10,15,0)),
    (25, 124, (24,1,0), (3,16,6), (2,16,7), (9,15,1)),
]
SECTORS = {"Credit files": 2, "Student alerts": 0, "Clinical records": 0,
           "Caller reputation": 0, "Driver scores": 1}


def require(ok, reason):
    if not ok:
        raise ValueError(reason)


def load(name):
    with (DIR / (name + ".csv")).open(encoding="utf-8", newline="") as f:
        rows = list(csv.DictReader(f))
    for r in rows:
        require(None not in r and all(s and s.strip() == s for s in r.values()), r)
        for k in ("edition", "score", "pdf_page", "pdf_pages", "printed_page"):
            if k in r:
                r[k] = int(r[k])
    return rows


def validate(editions, ratings, corrections):
    require([e["edition"] for e in editions] == list(range(1,10)), "Edition order")
    require(len(ratings) == 226 and len(corrections) == 25, "Record counts")
    for e, (size, total, *counts) in zip(editions, EXPECTED):
        n = e["edition"]
        rows = [r for r in ratings if r["edition"] == n]
        require(len(rows) == size == len({r["provider"] for r in rows}), n)
        for r in rows:
            require(sum(POINTS[r[k]] for k in FIELDS) == r["score"], r)
            require(1 <= r["pdf_page"] <= e["pdf_pages"], r)
            require(r["source"] == e["report"] + "#page=" + str(r["pdf_page"]), r)
            require(all(r[k] == e[k] for k in ("topic", "review_month")), r)
        require(sum(r["score"] for r in rows) == total, (n, total))
        for k, target in zip(FIELDS, counts):
            observed = Counter(r[k] for r in rows)
            require(tuple(observed[x] for x in POINTS) == target, (n, k, observed))
        print(f"Edition {n}: {size} entries, {total} points")
    last = {r["provider"]: r for r in ratings if r["edition"] == 9}
    require(set(last) == {r["provider"] for r in corrections}, "Mismatched providers")
    keys = ("correction_indicated", "earlier_recipients", "verification_named")
    for r in corrections:
        row = last[r["provider"]]
        require(all(row[k] == r[k] for k in (*FIELDS,"score","source")), r)
        require(r["printed_page"] + 1 == row["pdf_page"] and r["route"] in POINTS, r)
        require(all(r[k] in ("Yes", "Not documented") for k in keys), r)
        require((r[keys[0]] == "Yes") == (POINTS[r["reversibility"]] > 0), r)
        require((r[keys[1]] == "Yes") == (POINTS[r["reversibility"]] == 2), r)
    for sector, expected in SECTORS.items():
        sub = [r for r in corrections if r["sector"] == sector]
        require(len(sub) == 5 and sum(r[keys[1]] == "Yes" for r in sub) == expected, sector)
    require([sum(r[k] == "Yes" for r in corrections) for k in keys] == [19, 3, 0], keys)
    print("226 published scores, 904 component ratings. Edition 9 checks: 19, 3, 0.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--build", action="store_true", help="Regenerate JSON and the offline browser data")
    args = parser.parse_args()
    data = {name: load(name) for name in ("editions","ratings","corrections")}
    validate(**data)
    content = json.dumps(data, ensure_ascii=False, separators=(",",":"))
    for filename, result in [("index.json", content+"\n"), ("index.js","window.INDEX_DATA="+content+";\n")]:
        if args.build:
            (DIR/filename).write_bytes(result.encode("utf-8"))
        require((DIR/filename).read_text(encoding="utf-8") == result, f"Stale {filename}")
    print("JSON and browser data agree with the CSV files.")


if __name__ == "__main__":
    main()
