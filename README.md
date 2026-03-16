# Sales Funnel Template

This is a premium, high-ticket sales funnel template reverse-engineered from top-performing property coaching funnels.

## Structure

1.  **Sales Page** (`app/page.tsx`): Long-form copy designed to convert cold traffic. Key sections: Hero, VSL, Social Proof, Problem/Solution, Bio.
2.  **Application** (`app/application/page.tsx`): A multi-step qualifying form. This filters leads before they book a call.
3.  **Booking** (`app/booking/page.tsx`): Integration point for Calendly/Cal.com.
4.  **Backend** (`app/api/application/route.ts`): Handles form submissions. Currently saves to a local JSON file (`data/leads.json`).

## Customization Guide

### 1. Colors & Branding
Edit `app/globals.css` to change the color variables.
- `--primary`: Your accent color (currently Gold).
- `--background`: Page background (currently Dark/Black).

### 2. Content
- **Sales Copy**: Open `app/page.tsx` and replace the placeholder text strings.
- **Survey Questions**: Open `app/application/page.tsx` and edit the `questions` array.

### 3. Backend & Integrations
The current setup saves leads to `data/leads.json` for simplicity.
To connect to Zapier/Mailchimp:
1.  Open `app/api/application/route.ts`.
2.  Add a `fetch` call to your webhook URL inside the `POST` function.

```typescript
// Example Zapier Push
await fetch('YOUR_ZAPIER_WEBHOOK_URL', {
  method: 'POST',
  body: JSON.stringify(data)
});
```

### 4. Booking Calendar
Open `app/booking/page.tsx` and replace the placeholder `div` with your Calendar embed code (e.g. from Calendly).

## Running Locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.
