import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const tenantSlug = (body?.company?.toString().toLowerCase().replace(/\s+/g, '-') ?? 'demo-agency')

    const tenant = await prisma.tenant.create({
      data: {
        name: body?.company?.toString() ?? 'Demo Agency',
        slug: tenantSlug,
        country: 'AE',
        isActive: true,
      },
    })

    const user = await prisma.user.create({
      data: {
        tenantId: tenant.id,
        fullName: body?.name?.toString() ?? 'Demo Admin',
        email: body?.email?.toString().toLowerCase() ?? 'demo@agency.ae',
        passwordHash: 'demo-hash',
        role: 'OWNER',
        phone: body?.phone?.toString(),
      },
    })

    return NextResponse.json({ ok: true, tenantId: tenant.id, userId: user.id })
  } catch (error) {
    return NextResponse.json({ ok: false, message: 'Signup failed' }, { status: 500 })
  }
}
