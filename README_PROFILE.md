# Profile Data (education & experience)

This project includes a simple editable JSON file at `src/data/profile.json` where you can keep your education and experience entries.

How to edit:

- Open `client/src/data/profile.json` in your editor.
- Replace the placeholder values with your own information.
- `education` and `experience` are arrays. Add or remove objects as needed.
- Keep the JSON structure valid (use double quotes, commas between items, etc.).

Example experience entry:

```
{
  "company": "Company Name",
  "role": "Software Engineer",
  "startDate": "2021-06",
  "endDate": "2023-08",
  "location": "City, Country",
  "responsibilities": [
    "Built X feature",
    "Improved performance by Y%"
  ],
  "thoughts": "Reflect on what you learned or your impact."
}
```

If you'd like, I can wire this JSON into the UI so the profile is displayed live in the app. Ask me to "show profile" or "display profile in UI" and I will implement it for you.
