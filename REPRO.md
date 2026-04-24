# Reproduction: singleton nav flash in @payloadcms/plugin-multi-tenant

See [SINGLETON_NAV_FLASH.md](../SINGLETON_NAV_FLASH.md) for the full bug write-up.

## What this repo demonstrates

- A `site-settings` collection registered with the multi-tenant plugin as `isGlobal: true`.
- Two tenants (`Acme`, `Globex`), each with one seeded `site-settings` doc.
- An admin user with access to both tenants.

When you click **Site Settings** in the admin sidebar:

1. Browser navigates to `/admin/collections/site-settings` (the list view).
2. The plugin's `GlobalViewRedirect` server-redirects to the tenant's doc edit view.
3. The intermediate list paint is visible as a flash/reload.

Right-clicking and "Open in new tab" does **not** flash — that path skips the client-side `<Link>` handler.

## Prereqs

- Node 20+
- pnpm 9 or 10
- A running MongoDB (defaults to `mongodb://127.0.0.1:27017/payload-singleton-nav-flash`)

## Run

```bash
pnpm install
pnpm seed      # creates 2 tenants, 2 site-settings docs, admin@example.com / password
pnpm dev
```

Open http://localhost:3000/admin, log in as `admin@example.com` / `password`,
pick a tenant in the tenant selector, then click **Site Settings** in the
sidebar and watch for the flash.
