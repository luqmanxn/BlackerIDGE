# Blackridge Coal

A site for an industrial coal supplier, "Blackridge Coal". The company sells
thermal coal, coking coal, anthracite and briquettes to power plants, steel
mills, cement works and heating utilities. The home page opens on a white panel
with a slowly turning coal render, three count-up figures and a huge uppercase
headline. Behind it is a complete site:

- **Deliveries** (`/work`): supply contracts filtered by coal grade and searched
  by buyer. Filters live in the URL, so a reload keeps them.
- **Delivery page** (`/work/:slug`): summary, requirement and solution, results,
  gallery, buyer quote and the next delivery.
- **Products** (`/services`): five product lines with specifications, the
  four-step order process, three ways to buy and an FAQ.
- **Company** (`/studio`): numbers, values, team, certifications and buyers.
- **Careers** (`/careers`) and **role pages** (`/careers/:slug`) with an
  application form.
- **Request a quote** (`/contact`): a three-step quote request. The draft is
  kept in the browser as you type; sent requests are listed with their
  reference. Buyers can also email sales or request an appointment by email.
- A 404 page.

## Run it

```sh
bun install
bun run dev        # http://localhost:5305 (Vite + the Worker in workerd)
bun run build      # dist/client (assets) + dist/blackridge_coal/index.js (Worker)
bun run typecheck
```

## Edit it

- **`src/data.ts` holds every string, figure and piece of seed data.** Start there.
  - `SITE`, `NAV`, `MENU`: name, contact details and navigation.
  - `HOME`: the home page copy. `SERVICES`, `APPROACH`, `PROCESS`, `ENGAGEMENTS`, `FAQ`.
  - `PROJECTS`: the delivery contracts. `TESTIMONIALS`, `CLIENTS`, `STUDIO`, `CAREERS`, `ROLES`, `CONTACT`.
- **Every image goes through one constant, `IMAGES`, in `src/data.ts`.** The
  photos in `public/images/coal-*.jpg` are generated placeholders. To use your
  own, change each entry's `src` (a file in `public/images/` or any URL) and
  its `alt`. The six `holo*` entries are transparent coal 3D renders in
  `public/images/holo/`. The `grade` art is a JSV coal grade chart drawn in
  `src/components/Holo.tsx`; its data is `GRADE_CHART` in `src/data.ts`.
- **Pages** are in `src/pages/`; routes are declared in `src/App.tsx` with
  react-router.
- **What the browser keeps** (`src/lib/storage.ts`): the quote draft, sent
  requests and sent job applications, in `localStorage`.
- **`src/worker/index.ts`** is the Cloudflare Worker:
  - `POST /api/briefs`, `POST /api/applications` and `POST /api/subscribe`
    check their input and return `201` (with a `reference` for requests and
    applications), `422` with `fieldErrors` for bad fields, and `400` when the
    body is not a JSON object.
  - `GET /api/health` returns `{ ok: true }`; any other `/api/*` is a JSON 404.

  The checks live in `src/shared/validation.ts`, shared by the forms and the
  Worker. To keep quote requests, connect these routes to email, a CRM or a D1 table.

### Tokens (`src/styles.css`)

| Group | Tokens |
| --- | --- |
| Colour | `canvas`, `card`, `soft`, `line`, `line-strong`, `ink`, `ink-2`, `muted`, `faint` (decoration only), `night`, `night-2`, `night-muted`, `violet`, `violet-deep`, `violet-soft`, `violet-light`, `pink`, `cyan`, `success`, `danger`, `scrim` |
| Type | `--font-sans` Inter Tight; utilities `display` (big uppercase) and `caps` (12px captions) |
| Radius | `xs` 10px, `control` 16px, `card-sm` 22px, `card` 30px; pills use `rounded-full` + `.round` |
| Shadow | `card`, `float`, `violet`, `focus` |
| Motion | `--duration-fast/base/slow/hero`, `--ease-out-soft`, `--ease-in-out-soft`; keyframes `spin-slow`, `float`, `marquee`, `shimmer` |

The site is light only. With `prefers-reduced-motion`, the knot stops
turning, the objects stop floating, the marquee stops and figures show their
final value; fades remain.

## Deploy with Freebuff Sites

`deploy.json` already points at the build output. After `bun run build`, deploy
it with the `sites_deploy` tool (or the Sites API) from this directory.
