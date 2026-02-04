# Daily Expense Mobile App (Web)

This lightweight, mobile-friendly web app helps you track daily expenses against a base budget. If you spend more than the daily budget, the next day’s budget automatically reduces by the overage. If you spend less, the remaining balance rolls forward.

## How it works

- **Base daily budget:** Set your standard budget (default ₹200).
- **Balance:** `today balance = base budget - total spent`.
- **Tomorrow’s budget:** `base budget + today balance`.

## Run locally

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in a browser.
