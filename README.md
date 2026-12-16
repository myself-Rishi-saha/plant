# Planton

A modern plant e-commerce mobile app built with React Native, Expo, TypeScript, and Supabase.

## Features

- Authentication: Email/Password, OTP password recovery, Google OAuth, and optional biometric/PIN lock
- Plant Catalog: Categories (`Monstera`, `Aloe`, `Palm`, `Cactaceae`), special offers, search, price/rating filters, reviews, and wishlist
- Cart & Checkout: Persistent cart, quantity controls, shipping address picker (map coordinates), shipping types, and payment methods
- Orders & Wallet: Order tracking (`Active` / `Completed`), e-wallet balance, top-ups, and transaction history
- User Profile: Avatar upload to Supabase Storage, profile editing, saved addresses, and notifications

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure `.env`:
   ```env
   SUPABASE_URL=your_supabase_project_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. Set up the Supabase database:
   - Open your Supabase Dashboard → **SQL Editor**.
   - Run the contents of [`supabase/schema.sql`](supabase/schema.sql) to create all tables, RLS policies, triggers, RPC functions, the `avatars` storage bucket, and sample plant data.

4. Start the app:
   ```bash
   npx expo start
   ```
