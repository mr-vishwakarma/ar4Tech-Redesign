# Launch checklist (AR4 Tech web)

## Staging

- [ ] Create a Supabase project and run `supabase/migrations/001_contact_submissions.sql` (or equivalent) in the SQL editor.
- [ ] Set `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in the hosting provider (e.g. Vercel) environment variables.
- [ ] Deploy preview/staging; smoke-test contact form inserts in the `contact_submissions` table.
- [ ] Verify mobile layout, reduced-motion behaviour, and hero 3D fallback.

## Production cutover

- [ ] Replace `metadataBase` in `src/app/layout.tsx` if the canonical URL differs from `https://ar4-tech.com`.
- [ ] Point `ar4-tech.com` DNS to the hosting provider; enable HTTPS.
- [ ] Replace placeholder gallery media with approved photography/video.
- [ ] Confirm impact stats and ARAI claims with AR4 legal/comms.
- [ ] Add analytics (e.g. Vercel Analytics, Plausible, or GA4) if required.

## Performance

- [ ] Run Lighthouse on mobile; tune LCP (hero text first, 3D deferred).
- [ ] Confirm R3F loads only via `dynamic(..., { ssr: false })` on the home hero; keep product pages image-free until assets exist.
- [ ] After adding real GLB assets, compress with Draco and lazy-load per section.
