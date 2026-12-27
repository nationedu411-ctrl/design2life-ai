# Design2Life AI — Starter Prototype

A responsive React + Vite front-end starter for the Design2Life AI creative platform.

## Included
- Premium dark purple and black responsive dashboard
- AI prompt entry area
- Starter tool navigation for flyers, logos, social media, typography, photo editing and backgrounds
- Demo credit balance and simulated 3-credit generation action
- Recent prompt/project list (in-memory only)
- Inspiration cards that populate the prompt

## Important: prototype, not production AI
The current Generate button simulates the workflow and saves the prompt in the page state. It does **not** generate an image, authenticate users, persist projects to a database, charge payments, or deduct real purchased credits.

## Run locally
1. Install Node.js (LTS).
2. Extract this folder.
3. In this folder run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite.

## Production development still required
1. Backend API and database (users, projects, credit ledger).
2. Secure authentication and account recovery.
3. Image generation provider integration through server-side API routes. Never expose provider API keys in browser code.
4. Image editing and export pipeline.
5. Payment provider integration and verified server-side credit fulfilment.
6. Storage, moderation, rate limits, logging, privacy policy and terms.
7. Mobile packaging (e.g. React Native or a PWA-first release strategy), testing and deployment.

## Suggested initial architecture
- Frontend: React + Vite (this starter)
- Backend: Node.js API
- Database: PostgreSQL
- File storage: S3-compatible object storage
- AI: image generation/editing provider behind a server API
- Payments: select a provider after confirming launch countries and business requirements

## Brand
**Design2Life AI**  
*Your Imagination. Our Innovation. Unlimited Creativity.*
