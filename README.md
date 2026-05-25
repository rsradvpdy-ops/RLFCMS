# RLFCMS Web

This folder contains a browser-based RLFCMS application converted from the Windows Forms workflow.

The web editor keeps the executable-style layout:

- Main claim tabs: Add New Claim, Case Details, Filing, Documents, Export
- Claim detail sub-tabs: Accident/FIR Details, IV Records, Victim Details, Connected Claim Details, Own Damage Claim, Claim Strategy, Hearing Details
- Stakeholder sub-tabs: Company and Claimant Advocate
- Filing and Documents remain grid-based with select/upload/view/delete style columns

## Run locally

Open `index.html` directly in a browser, or run a static server:

```powershell
npx serve .
```

## Deploy with GitHub and Vercel

1. Push this folder to a GitHub repository.
2. Import that repository in Vercel.
3. Use the default static deployment settings. No build command is required.

## Real-time multi-device data

The app works immediately with browser storage. For live updates across devices, create a Firebase project with Firestore enabled, then paste the Firebase web config into `firebaseConfig` near the top of `app.js` and set `useFirebase` to `true`.

Until Firebase is configured, the app still updates instantly across browser tabs on the same device.

Document upload/view/download buttons are laid out like the `.exe` grid. To make actual files available across devices after Vercel deployment, connect Firebase Storage or another cloud file store.

## Supabase cloud storage

The current app uses the `rlfcms_data` table through Supabase REST. The required table shape is:

```sql
create table if not exists public.rlfcms_data (
  id text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
```

For the public anon key used by the static web app, Row Level Security policies must allow `select`, `insert`, `update`, and `delete` on this table, or a more restrictive equivalent for `id = 'main'`.

```sql
alter table public.rlfcms_data enable row level security;

create policy "rlfcms anon select" on public.rlfcms_data
for select to anon using (true);

create policy "rlfcms anon insert" on public.rlfcms_data
for insert to anon with check (true);

create policy "rlfcms anon update" on public.rlfcms_data
for update to anon using (true) with check (true);

create policy "rlfcms anon delete" on public.rlfcms_data
for delete to anon using (true);
```

The app writes with `return=minimal` so Supabase does not send the full multi-MB case database back after every save. If cloud sync reports a failure, the UI now shows the exact Supabase error message.

Admins can edit the cloud connection inside Vault Backup > Cloud Storage. Save the Cloud Storage Name, provider, Supabase REST URL, anon key, and table name, then click Sync Cloud Storage. Firebase fields are present for future migration planning, but the current single JSON database is too large for one Firestore document; moving to Firebase permanently requires splitting cases into collections and putting uploaded files in Firebase Storage.
