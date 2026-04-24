import 'dotenv/config'
import { getPayload } from 'payload'
import config from './payload.config'

// Seeds two tenants, a site-settings document for each, and an admin user
// with access to both tenants, so the flash on nav click is reproducible
// out of the box.
async function run() {
  const payload = await getPayload({ config })

  const existingTenants = await payload.find({ collection: 'tenants', limit: 10 })
  if (existingTenants.totalDocs === 0) {
    const acme = await payload.create({
      collection: 'tenants',
      data: { name: 'Acme', slug: 'acme' },
    })
    const globex = await payload.create({
      collection: 'tenants',
      data: { name: 'Globex', slug: 'globex' },
    })

    await payload.create({
      collection: 'site-settings',
      data: { siteName: 'Acme Site', tagline: 'We make everything', tenant: acme.id } as never,
    })
    await payload.create({
      collection: 'site-settings',
      data: { siteName: 'Globex Site', tagline: 'Planet conqueror', tenant: globex.id } as never,
    })

    const existingUsers = await payload.find({ collection: 'users', limit: 1 })
    if (existingUsers.totalDocs === 0) {
      await payload.create({
        collection: 'users',
        data: {
          email: 'admin@example.com',
          password: 'password',
          tenants: [
            { tenant: acme.id, roles: ['tenant-admin'] },
            { tenant: globex.id, roles: ['tenant-admin'] },
          ],
        } as never,
      })
      console.log('Created admin@example.com / password')
    }
  } else {
    console.log('Tenants already exist, skipping seed')
  }

  process.exit(0)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
