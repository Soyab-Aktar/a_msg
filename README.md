# A_msg

A calm, premium interactive thank-you website for a respected senior friend.

## Local Development

```bash
npm install
npm run dev
```

## Supabase

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor.
3. Copy `.env.example` to `.env.local`.
4. Add:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

Question answers are stored in `public.question_responses` with:

- `question_text`
- `selected_answers`
- `created_at`

If environment variables are missing, the experience still works and simply skips saving.

## Final Image

Place a personal reveal image at:

```text
public/final-image.jpg
```

Until that file exists, the final screen shows a polished fallback panel.
