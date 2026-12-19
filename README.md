# MANMOHAN OFFICIAL

Official personal website of Manmohan Kumar.

## Question papers library

Papers public site par dikhane ke liye:

1. PDF ko `papers/` folder mein add karein.
2. `papers/papers.json` mein file ka entry add karein:

```json
[
  {
    "title": "Chemical Engineering - 2025",
    "subject": "Thermodynamics",
    "year": "2025",
    "type": "Question Paper",
    "file": "papers/chemical-engineering-2025.pdf"
  }
]
```

3. `main` branch mein commit/push karein. GitHub Pages automatic deploy ho jayega.

Public submission link GitHub Issue form use karta hai. Visitor PDF ko Issue ke attachment area mein upload karega; admin submitted file ko repository ke `papers/` folder mein approve karke JSON entry add kar sakta hai.
