# Auswertung #500
Unveränderte Node-TAP-Jobprotokolle der neun verlinkten Jobs als logs/JOBID.log lesen. Eingang G01.csv, G02.csv und atlas/final-d06.tap als base.tap aus docs/pruefung/456/D06/R03 auf #499. Aufruf python matrix/g03_matrix.py --output audit. Der zusätzliche Warnschalter verified_all_green ist bei namensgleichen Treffern absichtlich false. Die gesonderte Kontrolle vergleicht Häufigkeiten aller Haupttitel im G02- und G03-Lauf. G02_JOBID.txt enthält pro Hauptresultat den vollständigen TAP-Titel ohne Zeit, Nummer und Ergebnis. G01-Rohlogs nur ergänzend, Job 155371053303 beim erneuten Abruf nicht verfügbar. Maßgeblich für G01 ist die vollständige 39er-Matrix. Die 20 verschachtelten Ergebnisse wurden separat verglichen. 

### matrix/g03_matrix.py

~~~~
#!/usr/bin/env python3
"""Reconcile the fixed #456 G03 case matrix with the nine original GitHub job logs."""

import argparse
import csv
import hashlib
import json
import re
from collections import Counter, defaultdict
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SHA = "2b9339de696fd1146d98d5885503a94bad5e61d5"
REPO = "https://github.com/pahlborn/bis-school-app_src"
RUN_VERIFY, RUN_IMAGES = 50472481195, 50472481201
SHARD_JOBS = (155736479337, 155736479449, 155736479338, 155736479390, 155736479391, 155736479376)
OTHER_JOBS = {
    155736479151: (RUN_VERIFY, "build"),
    155736479367: (RUN_IMAGES, "screenshot-matrix (c20)"),
    155736479509: (RUN_IMAGES, "screenshot-matrix (teil3)"),
}
COUNTS = ("tests", "suites", "pass", "fail", "cancelled", "skipped", "todo")
TIMESTAMP = re.compile(r"^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z) ")
ANSI = re.compile(r"\x1b\[[0-?]*[ -/]*[@-~]")
RESULT = re.compile(r"^( *)(ok|not ok) ([0-9]+) - (.*)$")
DIRECTIVE = re.compile(r"^((?:\\.|[^\\])*?)[ \t]+#[ \t]*(SKIP|TODO)\b(?:[ \t]+(.*))?$", re.I)
SUMMARY = re.compile(r"# (" + "|".join(COUNTS) + r") (\d+)")
CHECKOUT = re.compile(r"\[command\](?:\S*/)?git log -1 --format=%H")
SHARD_COMMAND = "const command = scripts.test.replace('node --test --test-concurrency=7 ', `node --test --test-concurrency=3 --test-shard=${shard} `)"
SHARD_EXEC = "execSync(command,{stdio:'inherit'})"
# The cases absent from the first five shard logs were checked against their
# original test definitions at SHA. Both CSV matrices retain the exact titles.
SOURCE_TITLE_CHECKED = {
    "G01-03": 11, "G01-04": 7, "G01-05": 8, "G01-06": 33, "G01-07": 8,
    "G01-08": 77, "G01-18": 941, "G01-19": 1309, "G01-20": 8,
    "G02-09": 149, "G02-12": 36, "G02-13": 103, "G02-14": 103, "G02-15": 187,
}
# The pinned source contains this single definition. The neighboring titles from
# the same file also appear in both G03 jobs, confirming repeated execution.
VERIFIED_REPEATS = {
    "G02-09": (
        f"{REPO}/blob/{SHA}/tests/titel.test.mjs#L140-L174",
        {155736479338, 155736479390},
        {"de existing title path: real touch 320×568, no overflow and readable next requirements",
         "event-reading parent restore and one undo preserve higher earned title and write replayable checkpoints"},
    ),
}


def result_record(lines, index):
    timestamp, raw, payload = lines[index]
    match = RESULT.fullmatch(payload)
    if match is None:
        return None
    indent, tap_status, number, title = match.groups()
    directive = DIRECTIVE.fullmatch(title)
    name = directive[1] if directive else title
    # Node's TAP reporter escapes both backslashes and literal '#' characters.
    name = re.sub(r"\\([\\#])", r"\1", name)
    status = "pass" if tap_status == "ok" else "fail"
    if directive:
        status = {"skip": "skipped", "todo": "todo"}[directive[2].lower()]
    diag = []
    kind = None
    pad = indent + "  "
    if index + 1 < len(lines) and lines[index + 1][2] == pad + "---":
        for _, line, body in lines[index + 1:]:
            if body and not body.startswith(pad):
                break
            diag.append(line)
            if body.startswith(pad + "type: "):
                kind = body.removeprefix(pad + "type: ").strip("'\"")
            if body == pad + "...":
                break
        if status == "fail" and any("failureType: 'cancelledByParent'" in line for line in diag):
            status = "cancelled"
    record = {
        "name": name, "raw_title": title, "tap_number": int(number), "depth": len(indent),
        "line": index + 1, "timestamp": timestamp, "status": status, "raw_line": raw, "type": kind,
    }
    if directive:
        record["directive_reason"] = directive[3]
    if status != "pass":
        record["diagnostic"] = diag
    return record


def expected_cases(root):
    cases = []
    with (root / "G01.csv").open(encoding="utf-8-sig", newline="") as handle:
        for index, row in enumerate(csv.DictReader(handle), 1):
            cases.append({
                "group": "G01", "id": f"G01-{index:02}", "name": row["Fall"],
                "definition": row["Quelle"], "matrix_line": f"G01.csv:{index + 1}",
                "historical_job": row["Früherer G01-Job"], "development_rerun": row["R03-Nachlauf"],
            })
    with (root / "G02.csv").open(encoding="utf-8-sig", newline="") as handle:
        for index, row in enumerate(csv.DictReader(handle), 1):
            cases.append({
                "group": "G02", "id": row["ID"], "name": row["Fall"],
                "definition": row["Quelle bei #496"], "matrix_line": f"G02.csv:{index + 1}",
                "historical_job": row["G02-Job"], "historical_tap_number": row["TAP Nr."],
                "historical_failure": row["Ist im G02-Lauf"], "local_baseline": row["Lokaler Ausgang"],
                "development_rerun": row["R03-Nachlauf"],
            })
    base_lines = [(None, line, line) for line in (root / "base.tap").read_text(encoding="utf-8").splitlines()]
    baseline = [result_record(base_lines, index) for index in range(len(base_lines))]
    old_cases = [entry for entry in baseline if entry and entry["depth"] == 0 and 2 <= entry["tap_number"] <= 15]
    if any(entry["status"] != "pass" or not entry["name"].startswith("D-06 ") for entry in old_cases):
        raise ValueError("base.tap: erwartete R02-Fälle Nr. 2–15 haben abweichenden Inhalt")
    for index, entry in enumerate(old_cases, 1):
        cases.append({
            "group": "R02", "id": f"R02-{index:02}", "name": entry["name"],
            "matrix_line": f"base.tap:{entry['line']}", "development_tap_number": entry["tap_number"],
        })
    expected_sizes = {"G01": 39, "G02": 19, "R02": 14}
    if Counter(case["group"] for case in cases) != expected_sizes:
        raise ValueError(f"Falllisten haben nicht die festen Größen {expected_sizes}")
    if len({case["id"] for case in cases}) != len(cases):
        raise ValueError("Doppelte Fall-ID in Eingaben")
    for case in cases:
        line = SOURCE_TITLE_CHECKED.get(case["id"])
        if line is not None:
            path = case["definition"].split(":", 1)[0]
            case["confirmed_title_source"] = f"{REPO}/blob/{SHA}/{path}#L{line}"
    return cases


def locations(lines, pattern, start=0, stop=None):
    return [
        {"line": index + 1, "timestamp": timestamp, "raw_line": raw}
        for index, (timestamp, raw, payload) in enumerate(lines)
        if index >= start and (stop is None or index < stop) and pattern(payload)
    ]


def parse_tap(lines, job, shard):
    errors = job["issues"]
    headers = [i for i, (_, _, body) in enumerate(lines) if body == "TAP version 13"]
    if len(headers) != 1:
        errors.append(f"{len(headers)} TAP-Köpfe statt genau eines")
    start = headers[0] if headers else 0
    evidence = job["evidence"]
    evidence["shard_command"] = locations(lines, lambda s: s.strip() == SHARD_COMMAND, stop=start)
    evidence["execution"] = locations(lines, lambda s: s.strip() == SHARD_EXEC, stop=start)
    evidence["shard_environment"] = locations(lines, lambda s: s.strip() == f"TEST_SHARD: {shard}/6", stop=start)
    filters = locations(lines, lambda s: any(x in s for x in ("--test-name-pattern", "--test-skip-pattern", "--test-only")), stop=start)
    if not all(evidence[key] for key in ("shard_command", "execution", "shard_environment")) or filters:
        errors.append("Ungefilterte Ausführung der erwarteten Gruppe nicht vollständig belegt")
        evidence["filter_mentions"] = filters
    records = [record for index in range(start, len(lines)) if (record := result_record(lines, index))]
    for record in records:
        record["job_id"] = job["job_id"]
        record["run_id"] = job["run_id"]
        record["log"] = job["log"]
    top = [record for record in records if record["depth"] == 0]
    plan = locations(lines, lambda s: bool(re.fullmatch(r"1\.\.\d+", s)), start)
    job["tap_plan"] = plan
    if len(plan) != 1 or [record["tap_number"] for record in top] != list(range(1, len(top) + 1)):
        errors.append("TAP-Plan fehlt, ist wiederholt oder die TAP-Nummern haben Lücken")
    elif int(lines[plan[0]["line"] - 1][2].split("..")[1]) != len(top):
        errors.append("TAP-Plan und Zahl der Hauptresultate weichen ab")
    summaries = defaultdict(list)
    for index in range(start, len(lines)):
        match = SUMMARY.fullmatch(lines[index][2])
        if match:
            summaries[match[1]].append({"line": index + 1, "value": int(match[2])})
    job["tap_summary_lines"] = dict(summaries)
    if any(len(summaries[key]) != 1 for key in COUNTS):
        errors.append("TAP-Endsumme unvollständig oder mehrfach")
    else:
        totals = {key: summaries[key][0]["value"] for key in COUNTS}
        job["totals"] = totals
        measured = Counter(record["status"] for record in records if record["type"] == "test")
        observed_suites = sum(record["type"] == "suite" for record in records)
        job["observed_tap_results"] = {"top_level": len(top), "nested": len(records) - len(top),
                                       "suites": observed_suites, "test_statuses": dict(measured)}
        if totals["tests"] != sum(totals[key] for key in COUNTS[2:]):
            errors.append("TAP-Endsumme widerspricht den Teilzahlen")
        if (totals["tests"] != sum(measured.values()) or totals["suites"] != observed_suites
                or any(totals[key] != measured[key] for key in COUNTS[2:])):
            errors.append("TAP-Teilzahlen stimmen nicht mit den Fallzeilen überein")
    omissions = locations(lines, lambda s: s.lstrip().startswith("Bail out!"), start)
    if omissions:
        evidence["tap_bailouts"] = omissions
        errors.append("TAP-Abbruch im Log")
    job["failures"] = [record for record in records if record["status"] == "fail"]
    job["omissions"] = [record for record in records if record["status"] in {"cancelled", "skipped", "todo"}]
    job["first_test_failure"] = next(iter(job["failures"]), None)
    return records


def matrix_rows(lines):
    rows = []
    for i, (_, raw, payload) in enumerate(lines, 1):
        if payload.startswith('{"width":') or payload.startswith('{"result":'):
            try:
                rows.append({"line": i, "raw_line": raw, "value": json.loads(payload)})
            except json.JSONDecodeError:
                continue
    return rows


def check_artifact_job(lines, job):
    evidence, kind = job["evidence"], job["kind"]
    if kind == "build":
        evidence["build_success"] = locations(lines, lambda s: s == "Suchlauf bestanden:")
        evidence["app_version"] = locations(lines, lambda s: s.startswith("App ") and " Version V " in s)
        artifact = "big-quest-test-"
        passed = bool(evidence["build_success"] and evidence["app_version"])
    else:
        rows = matrix_rows(lines)
        evidence["matrix_results"] = rows
        values = [row["value"] for row in rows]
        if kind == "screenshot-matrix (c20)":
            artifact = "parent-styleguide-c20-matrix-" + SHA
            passed = [(row.get("width"), row.get("result"), row.get("pairs")) for row in values] == [
                (390, "PASS", 16), (530, "PASS", 32), (820, "PASS", 48),
            ]
        else:
            artifact = "parent-styleguide-teil3-matrix-" + SHA
            expected = {
                "result": "PASS for named safe capture completeness and source integrity",
                "source": SHA, "states": 42, "pairs": 504, "captures": 1140,
                "appOnly": 132, "selected": 40, "withheld": 4,
            }
            passed = len(values) == 1 and all(values[0].get(key) == value for key, value in expected.items())
    evidence["artifact_upload"] = locations(
        lines, lambda s: s.startswith("Artifact " + artifact) and "has been successfully uploaded!" in s,
    )
    if not passed or len(evidence["artifact_upload"]) != 1:
        job["issues"].append("Erwartete Build- oder Bildmatrixausgabe samt Artefakt fehlt oder weicht ab")


def read_job(logs, job_id, run_id, kind, shard=None):
    path = logs / f"{job_id}.log"
    job = {
        "job_id": job_id, "run_id": run_id, "kind": kind,
        "url": f"{REPO}/actions/runs/{run_id}/job/{job_id}", "log": str(path),
        "issues": [], "evidence": {}, "checkout": [], "totals": None,
    }
    try:
        data = path.read_bytes()
        raw_lines = data.decode("utf-8-sig").split("\n")
    except (OSError, UnicodeDecodeError) as error:
        job["issues"].append(str(error))
        return job, []
    job["log_sha256"] = hashlib.sha256(data).hexdigest()
    lines = []
    for raw in raw_lines:
        raw = raw.removesuffix("\r")
        match = TIMESTAMP.match(raw)
        lines.append((match[1] if match else None, raw, ANSI.sub("", raw[match.end():] if match else raw)))
    if any(raw and timestamp is None for timestamp, raw, _ in lines):
        job["issues"].append("Log enthält nicht leere Zeilen ohne GitHub-Zeitstempel")
    job["evidence"]["job_name"] = locations(lines, lambda s: s == f"Complete job name: {kind}")
    job["evidence"]["node_version"] = locations(lines, lambda s: s.startswith("node: v"))
    if len(job["evidence"]["job_name"]) != 1:
        job["issues"].append("Erwarteter GitHub-Jobname fehlt oder erscheint mehrfach")
    for index, (_, _, body) in enumerate(lines[:-1]):
        if CHECKOUT.fullmatch(body):
            timestamp, raw, value = lines[index + 1]
            job["checkout"].append({"command_line": index + 1, "line": index + 2, "sha": value,
                                    "timestamp": timestamp, "raw_line": raw})
    if len(job["checkout"]) != 1 or job["checkout"][0]["sha"] != SHA:
        job["issues"].append("Exakter Checkout durch git log -1 --format=%H fehlt, weicht ab oder erscheint mehrfach")
    job["errors"] = locations(lines, lambda s: s.startswith("##[error]"))
    job["first_runner_error"] = next(iter(job["errors"]), None)
    if shard is None:
        check_artifact_job(lines, job)
        return job, []
    return job, parse_tap(lines, job, shard)


def run(root, logs):
    jobs = []
    by_name = defaultdict(list)
    cases = expected_cases(root)
    for shard, job_id in enumerate(SHARD_JOBS, 1):
        job, records = read_job(logs, job_id, RUN_VERIFY, f"verify ({shard})", shard)
        jobs.append(job)
        for record in records:
            by_name[record["name"]].append(record)
    for job_id, (run_id, kind) in OTHER_JOBS.items():
        job, _ = read_job(logs, job_id, run_id, kind)
        jobs.append(job)
    jobs_by_id = {job["job_id"]: job for job in jobs}
    for case in cases:
        matches = list(by_name[case["name"]])
        case["matches"] = sorted(matches, key=event_order)
        match_jobs = {hit["job_id"] for hit in matches}
        repeat = VERIFIED_REPEATS.get(case["id"])
        verified_repeat = repeat and len(matches) == len(match_jobs) and match_jobs == repeat[1] and all(
            {hit["job_id"] for hit in by_name[name]} == match_jobs for name in repeat[2]
        )
        if verified_repeat:
            case["repeated_definition_source"] = repeat[0]
        if not matches:
            case["status"] = "missing"
        elif len(matches) > 1 and not verified_repeat:
            case["status"] = "ambiguous"
        elif any(jobs_by_id[hit["job_id"]]["issues"] for hit in matches):
            case["status"] = "unverified"
        else:
            outcomes = {hit["status"] for hit in matches}
            case["status"] = next(iter(outcomes)) if len(outcomes) == 1 else "conflicting"
    aggregates = {
        group: Counter(case["status"] for case in cases if case["group"] == group)
        for group in ("G01", "G02", "R02")
    }
    available_totals = [job["totals"] for job in jobs if job["totals"] is not None]
    sums = {key: sum(total[key] for total in available_totals) for key in COUNTS}
    verified = [job for job in jobs if not job["issues"]]
    failures = [record for job in jobs for record in job.get("failures", [])]
    first_failure = min(failures, key=event_order, default=None)
    runner_errors = [dict(error, job_id=job["job_id"], log=job["log"]) for job in jobs for error in job.get("errors", [])]
    cross_shard = {name: matches for name, matches in by_name.items() if len({hit["job_id"] for hit in matches}) > 1}
    return {
        "commit": SHA, "mandate": f"{REPO}/issues/456#issuecomment-7864842975",
        "inputs": {name: hashlib.sha256((root / name).read_bytes()).hexdigest()
                   for name in ("G01.csv", "G02.csv", "base.tap")},
        "job_count_without_evidence_issues": len(verified), "jobs": jobs, "cases": cases,
        "case_counts": aggregates, "shards_with_observed_totals": len(available_totals),
        "observed_totals": sums, "first_test_failure": first_failure,
        "first_runner_error": min(runner_errors, key=event_order, default=None),
        "distinct_observed_tap_names": len(by_name), "cross_shard_repeated_tap_names": cross_shard,
        "matched_unique_results": len({(hit["job_id"], hit["line"]) for case in cases for hit in case["matches"]}),
        "verified_all_green": len(verified) == len(jobs) and len(available_totals) == len(SHARD_JOBS)
        and all(sums[key] == 0 for key in ("fail", "cancelled", "skipped", "todo"))
        and all(case["status"] == "pass" for case in cases) and not cross_shard
        and not any(job.get("errors") for job in jobs),
    }


def event_order(row):
    return row["timestamp"] is None, row["timestamp"], row["line"]


def write_cases(path, cases):
    fields = ["group", "id", "status", "name", "definition", "matrix_line", "historical_job", "historical_tap_number",
              "historical_failure", "local_baseline", "development_rerun", "development_tap_number", "confirmed_title_source",
              "run_id", "job_id", "log", "tap_number", "line", "timestamp", "raw_title", "raw_line",
              "repeated_definition_source", "additional_job_tap_line_matches"]
    with path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=fields, extrasaction="ignore")
        writer.writeheader()
        for case in cases:
            hits = case["matches"]
            match = hits[0] if hits and case["status"] != "ambiguous" else {}
            additional = hits[1:] if match else hits
            refs = " | ".join(f"{hit['job_id']}:{hit['tap_number']}:{hit['line']}" for hit in additional)
            writer.writerow({**case, **match, "status": case["status"], "name": case["name"],
                             "additional_job_tap_line_matches": refs})


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--inputs", type=Path, default=ROOT, help="directory containing G01.csv, G02.csv and base.tap")
    parser.add_argument("--logs", type=Path, default=ROOT / "logs", help="directory containing <job-id>.log")
    parser.add_argument("--output", type=Path, default=ROOT / "matrix" / "g03-results", help="report directory")
    args = parser.parse_args()
    report = run(args.inputs, args.logs)
    args.output.mkdir(parents=True, exist_ok=True)
    (args.output / "report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    write_cases(args.output / "cases.csv", report["cases"])
    for job in report["jobs"]:
        totals = job["totals"]
        outcome = f"{totals['pass']}/{totals['tests']}" if totals else "–"
        print(f"{job['job_id']}  {job['kind']}  {outcome}  {'; '.join(job['issues']) or 'Beleg vollständig'}")
    print(f"Globale TAP-Summe aus {report['shards_with_observed_totals']}/6 Gruppen: {report['observed_totals']}")
    for group, outcomes in report["case_counts"].items():
        print(f"{group}: {dict(outcomes)}")
    print(f"Jobübergreifend wiederkehrende TAP-Namen: {len(report['cross_shard_repeated_tap_names'])}")
    print(f"Berichte: {args.output}")
    return 0 if report["verified_all_green"] else 1


if __name__ == "__main__":
    raise SystemExit(main())

~~~~

### coverage.py

~~~~
from pathlib import Path
import collections,re
def collect(pat,logs=False):
 rows=collections.defaultdict(list)
 for p in sorted(Path('.').glob(pat)):
  for i,s in enumerate(p.read_text().splitlines(),1):
   if logs:
    m=re.match(r'^\S+Z (?:not )?ok (\d+) - (.+)',s)
    if not m:continue
    s=m[2]
   rows[s].append(p.stem+':'+str(i))
 print(pat,len(rows),sum(map(len,rows.values())),sum(len(v)>1 for v in rows.values()))
 return rows
a,b,c=collect('G01_*.txt'),collect('G02_*.txt'),collect('logs/*.log',True)
for name,rows in [('G01',a),('G02',b)]:
 missed=sorted(rows.keys()-c.keys())
 print(name,len(missed),'missing',missed[:2])
 Path(name+'missing.txt').write_text('\n'.join(missed))
print('missing both baseline',len((a.keys()&b.keys())-c.keys()))
Path('duplicates.txt').write_text('\n'.join(f'{v} {k}' for k,v in c.items() if len(v)>1))
def counts(x):return collections.Counter({k:len(v) for k,v in x.items()})
print('less',counts(b)-counts(c),'more',counts(c)-counts(b))

~~~~

### duplicates.txt

~~~~
['155736479337:731', '155736479338:2067'] Uebungsblatt: 6 Aufgaben aus den Fokus-Themen, Schreibaufgabe, Loesungsseite, Druck ausgeloest
['155736479337:737', '155736479338:2073'] beim Drucken erscheint nur das Blatt, hell
['155736479337:743', '155736479338:2079'] A9: Kind traegt sein Blatt selbst ein – Ansicht wie Practise Today, Nummer vom Blatt, nur das Blatt-Ergebnis
['155736479337:749', '155736479338:2085'] A10: Elternseite zeigt nur den Stand – keine Eingabeknoepfe; leeres Blatt verwerfen; Hinweis in der Uebersicht
['155736479337:755', '155736479338:2091'] nicht eingetragen nach 14 Tagen: zaehlt nicht, ruhiger Vermerk, kein Hinweis mehr
['155736479337:761', '155736479338:2097'] Blatt-Nummer steht auf dem Papier und in der PDF-Datei
['155736479337:767', '155736479338:2103'] About: Hinweis, Leitgedanken, Lernlogik, Herkunft, Datenschutz und Quellen, deutsch und englisch
['155736479337:773', '155736479338:2109'] full automatic starter and explicit non-Maths sheets retain task/answer/print contracts without inventing a Maths task
['155736479337:2134', '155736479338:2115'] iPhone SE: profile button visible at start, dialog fully on screen, save shows one confirmation
['155736479337:2140', '155736479338:2121'] Smartphone: profile button visible at start, dialog fully on screen, save shows one confirmation
['155736479337:2146', '155736479338:2127'] iPad: profile button visible at start, dialog fully on screen, save shows one confirmation
['155736479337:2152', '155736479338:2133'] Laptop: profile button visible at start, dialog fully on screen, save shows one confirmation
['155736479337:2158', '155736479338:2139'] existing name and birthday are pre-filled; Close and Save without change keep storage byte-identical
['155736479337:2164', '155736479338:2145'] birthday: "—" removes it, half a date or a non-existent day is not saved
['155736479337:2170', '155736479338:2151'] data minimisation: exactly first name, last name, birthday (day and month only), emoji; no age field; school only behind its own button; old controls are gone
['155736479337:2176', '155736479338:2157'] stored birth year is erased; last name is independent and leap-day birthdays need no year
['155736479337:2182', '155736479338:2163'] birthday party with the year: two days before a countdown, on the day the wish with the name
['155736479337:2188', '155736479338:2169'] parents add last name with day/month birthday in the grown-ups area; a half date is refused; the name is shown as text
['155736479337:2194', '155736479338:2175'] name is shown as text, never as HTML
['155736479337:2200', '155736479338:2181'] parents clear profile fields separately without removing learning or school data
['155736479337:2248', '155736479338:2319'] nach einer Runde: Leckerli waehlen – Witz mit Aufloesung, Mystery Question einmal am Tag, freigegebene Pisolala-Geschichte
['155736479337:2254', '155736479338:2325'] Pisolala auf Deutsch nur nach einer Runde im Fach Deutsch (Anleitung)
['155736479337:2260', '155736479338:2331'] Studios: Lese-Studio hat die Aufnahme statt einer Stoppuhr; Pantastic behält die Stoppuhr; Mikrofon erst nach Tipp
['155736479337:2266', '155736479338:2337'] die Mystery Question ist den ganzen Tag dieselbe und wechselt am naechsten Tag
['155736479337:2272', '155736479338:2343'] Wissensbaum: sechs gleiche-Tags-Erfolge ergeben einen Ast; sechs Fehlertage erzeugen kein Wissen
['155736479337:2278', '155736479338:2349'] Challenge: freiwillig; annehmen gibt Brave Spark (auch bei Fehler), danach Glow-Frage -> Amazing Attitude
['155736479337:2284', '155736479338:2355'] Challenge ablehnen beendet die Runde ohne Fehler
['155736479337:2290', '155736479338:2361'] Leitsatz-Botschaften: hoechstens eine pro Runde, auch bei vielen Fehlern
['155736479337:2296', '155736479338:2367'] Mottozeiten: Halloween-Kuerbis, Adventskalender mit Tuerchen bis heute
['155736479337:2302', '155736479338:2373'] Geburtstag: das Kind traegt ihn selbst ein; zwei Tage vorher Vorfreude, am Tag Glueckwunsch
['155736479337:2308', '155736479338:2379'] Elternbereich: Spannungsgrenze fuer Pisolala einstellbar (Voreinstellung: ein bisschen spannend)
['155736479337:2441', '155736479449:1097'] Gegenproben Umwandlung: geaenderte Stellen in index.html und Namensgleichheit brechen ab
['155736479338:1408', '155736479391:1532'] Laengenpruefung: die laengste (oder kuerzeste) Antwort ist hoechstens in 40 % der Fragen die richtige
['155736479338:1956', '155736479376:629'] Fragen aller Quests: keine Widersprueche; jede Runde 8 Aufgaben, keine doppelt, Grundlage wo vorgesehen (Node)
['155736479338:1963', '155736479376:636'] Practise Today und Fach-Mixe: viele Runden durchspielbar, ohne Haenger (Node, mit Zeitlimit)
['155736479338:1970', '155736479376:643'] jede Quest: Runden mit richtigen Antworten ergeben 8 von 8 (Node)
['155736479338:1977', '155736479376:650'] maths: an easier example for (almost) every computable task; never the task’s own answer (Node)
['155736479338:1985', '155736479376:658'] English, German, Science, Library: an easier example wherever a task type allows it; never the answer (Node)
['155736479338:1993', '155736479376:666'] Sandbox: Endlosschleife wird zum Fehler (Zeitlimit), App-Fehler kommen an
['155736479338:2000', '155736479391:622'] Anpassung haelt die Vorgaben in jeder Quest zuverlaessig ein (viele Runden, direkt gerechnet, Node)
['155736479338:2007', '155736479391:1715'] "Show me how" gives a short tip, not the answer: no evidence, no review, the child can still answer
['155736479338:2013', '155736479391:1721'] right answer after the tip: star, counted as "with help" (support level), not independent
['155736479338:2019', '155736479391:1727'] wrong answer after the tip: no second tip, the explained answer once, review and bridge
['155736479338:2025', '155736479391:1733'] "Show me the answer" after the tip: solution once, not passed (yellow, no "Not quite"), review tomorrow, bridge
['155736479338:2031', '155736479391:1739'] the tip alone leaves existing evidence untouched
['155736479338:2037', '155736479391:1745'] after a first mistake the tip comes by itself; the button then offers the answer: red dot, first error counts
['155736479338:2043', '155736479391:1751'] wrong first answer still records exactly one error with its level
['155736479338:2049', '155736479391:1757'] German quest: "Zeig mir, wie" and "Zeig mir die Lösung"
['155736479338:2055', '155736479391:1763'] "Show me an example": an EASIER worked example with other numbers; then the child solves its own task (with help)
['155736479338:2061', '155736479391:1769'] no easier example for a task that is already at the support level
['155736479338:2187', '155736479390:2124'] 0 stars: chip shows 🧭 Explorer with readable contrast
['155736479338:2193', '155736479390:2130'] 25 stars: chip shows 🔍 Investigator with readable contrast
['155736479338:2199', '155736479390:2136'] 60 stars: chip shows 🔬 Scientist with readable contrast
['155736479338:2205', '155736479390:2142'] 120 stars: chip shows 🎓 Professor with readable contrast
['155736479338:2211', '155736479390:2148'] 250 stars: chip shows 🌟 Legend with readable contrast
['155736479338:2217', '155736479390:2154'] new title: exactly one celebration and one line; reload does not celebrate again
['155736479338:2223', '155736479390:2160'] first start with many stars: title remembered quietly, no celebration
['155736479338:2229', '155736479390:2166'] knowledge jumps over several titles: one celebration for the highest
['155736479338:2235', '155736479390:2172'] title never goes down
['155736479338:2241', '155736479390:2178'] reduced motion: no confetti, the line still appears
['155736479338:2247', '155736479390:2184'] explorer path with 13 stars (real click, fully on a 320 px phone): "Next: Investigator · 3 more secure quests"
['155736479338:2253', '155736479390:2190'] explorer path with 59 stars (real click, fully on a 320 px phone): "Next: Scientist · 6 more secure quests · 2 more subjects"
['155736479338:2259', '155736479390:2196'] explorer path with 250 stars (real click, fully on a 320 px phone): "You are a Legend! Keep exploring."
['155736479338:2265', '155736479390:2202'] actual family login and real Numbers tasks reach the third M at zero total stars; reload keeps title without another celebration
['155736479338:2271', '155736479390:2208'] de existing title path: real touch 768×1024, no overflow and readable next requirements
['155736479338:2277', '155736479390:2214'] en existing title path: real touch 1024×768, no overflow and readable next requirements
['155736479338:2283', '155736479390:2220'] de existing title path: real touch 320×568, no overflow and readable next requirements
['155736479338:2289', '155736479390:2226'] real parent file restore converts legacy once, preserves a higher earned title, exports checkpoint and blocks new-star promotion after reload
['155736479338:2295', '155736479390:2232'] event-reading parent restore and one undo preserve higher earned title and write replayable checkpoints
['155736479338:2301', '155736479390:2238'] papa: adult/grant view reads the knowledge title, does not migrate/write a child's title or celebrate
['155736479338:2307', '155736479390:2244'] frau: adult/grant view reads the knowledge title, does not migrate/write a child's title or celebrate
['155736479338:2313', '155736479390:2250'] chef: adult/grant view reads the knowledge title, does not migrate/write a child's title or celebrate
~~~~
