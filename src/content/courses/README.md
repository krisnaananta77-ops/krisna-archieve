# Courses

One JSON file per course, for example `loss-models.json`. The file name (without `.json`) is the course id.

```json
{
  "title": "Loss Models",
  "code": "AS-301",
  "category": "actuarial",
  "status": "in-progress",
  "semester": "5th semester",
  "textbook": { "title": "Loss Models: From Data to Decisions", "author": "Klugman, Panjer, Willmot", "edition": "5th" },
  "topics": ["Severity", "Frequency"]
}
```

`category` is `actuarial` or `investment`. `status` is `planned`, `in-progress` or `completed`. `code`, `semester`, `textbook` and `topics` are optional.
