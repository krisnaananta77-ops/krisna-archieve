# Career tracks

One JSON file per field, for example `life-insurance.json`.

```json
{
  "field": "Life Insurance",
  "order": 1,
  "why": "Why I am interested.",
  "requiredSkills": ["Life contingencies"],
  "evidence": [{ "label": "Pricing exercise", "projectRef": "my-project" }],
  "gaps": ["Excel modelling"],
  "nextActions": ["Finish exam P by March"]
}
```

Each evidence item needs `projectRef` (a file name in `src/content/projects`) or `url`.
