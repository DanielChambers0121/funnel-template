# Deployment & Setup Guide

This guide walks you through connecting your new Supabase database and deploying this funnel to Netlify.

## 1. Supabase Setup
1. Go to [Supabase](https://supabase.com) and create a new project.
2. Once created, go to the **SQL Editor** in the left sidebar.
3. Paste the following SQL and click **Run**:

```sql
create table leads (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  phone text,
  answers jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
```

4. Go to **Project Settings -> API**.
5. Copy your **Project URL** and your **service_role** secret API key. 
   > ⚠️ **SECURITY WARNING:** Do not use the `anon public` key if you want to ensure users cannot maliciously read/write directly from their browsers. Using the `service_role` key ensures only your Next.js backend (API routes) can communicate with your database.

## 2. Google Sheets Integration (Optional)
If you want to send leads to Google Sheets, use Zapier or Make.com:
1. Create a new Zap/Scenario triggered by a "Catch Hook" (Webhook).
2. Copy the Webhook URL they provide.
3. The Webhook will receive the JSON data containing `name`, `email`, `phone`, and `answers`.
4. Connect the next step in Zapier/Make to Google Sheets and map these fields to your columns.
5. Save the Webhook URL; you will need it for Netlify.

## 3. GitHub/GitLab Respository
Your code needs to be in a Git repository to deploy to Netlify.
1. Create a new repository on GitHub.
2. Open your terminal in the `funnel_template` folder.
3. Run these commands (replacing the URL with your GitHub repo URL):

```bash
git init
git add .
git commit -m "Initial commit with Supabase integration"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

## 4. Netlify Deployment
1. Go to [Netlify](https://www.netlify.com/) and log in.
2. Click **Add new site -> Import an existing project**.
3. Choose **GitHub** and authorize if needed. Select your new `funnel-template` repository.
4. Leave the basic build settings as default (Build command: `npm run build`, Publish directory: `.next`).
5. Click **Add environment variables**. Add the following:
   - Key: `SUPABASE_URL` | Value: *(Paste your Supabase Project URL)*
   - Key: `SUPABASE_SERVICE_ROLE_KEY` | Value: *(Paste your Supabase service_role secret key)*
   - Key: `GOOGLE_SHEETS_WEBHOOK_URL` | Value: *(Optional: Paste your Zapier/Make webhook URL)*
6. Click **Deploy Site**.

Netlify will build your site and provide you with a live URL. Test the application form on the live URL to ensure leads appear in your Supabase table!
