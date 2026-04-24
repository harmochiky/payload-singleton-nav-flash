import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    {
      name: 'tenants',
      type: 'array',
      fields: [
        {
          name: 'tenant',
          type: 'relationship',
          relationTo: 'tenants',
          required: true,
        },
        {
          name: 'roles',
          type: 'select',
          hasMany: true,
          defaultValue: ['tenant-admin'],
          options: [
            { label: 'Tenant Admin', value: 'tenant-admin' },
            { label: 'Tenant Viewer', value: 'tenant-viewer' },
          ],
        },
      ],
    },
  ],
}
