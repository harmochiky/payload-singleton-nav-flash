import type { CollectionConfig } from 'payload'

// A per-tenant "singleton" collection. The multi-tenant plugin is configured
// with `isGlobal: true` for this slug, so each tenant should have at most one
// document and the admin should treat it as a global/singleton.
export const SiteSettings: CollectionConfig = {
  slug: 'site-settings',
  admin: {
    useAsTitle: 'siteName',
    group: 'Content',
  },
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true,
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      required: true,
    },
    {
      name: 'tagline',
      type: 'text',
    },
  ],
}
