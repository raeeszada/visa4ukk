# Visa4.uk – frontend (React + TypeScript + Vite)

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # type-check + production build

Deploy on Vercel: import the repo, framework "Vite" (vercel.json already handles page refreshes).

## Where things live
- `src/data/countries.ts` – all countries, fees, processing days, Wikipedia photo titles, visa-free/e-visa rules
- `src/data/policy.ts` – nationality → requirement logic and document checklists
- `src/data/offices.ts` – office details (empty; footer/contact fill in automatically once added)
- `src/config.ts` – brand name and currency symbol
- `src/pages/*` – Home, Visa, Countries, CountryPage, Eligibility, Services, Track, Contact, Login, Apply

## Important
Fees and visa rules are SAMPLE data so the UI works. Verify against official embassy sources before launch.
Login, Apply, Contact and Track are UI only – look for `TODO` comments to connect your backend.
Photos load from Wikipedia and flags from flagcdn.com at runtime.
