import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const [tenantCount, activeTenantCount, leadCount, userCount, subscriptionCount] = await Promise.all([
      prisma.tenant.count({ where: { deletedAt: null } }),
      prisma.tenant.count({ where: { deletedAt: null, isActive: true } }),
      prisma.lead.count({ where: { deletedAt: null } }),
      prisma.user.count(),
      prisma.paddleSubscription.count(),
    ])

    const recentTenants = await prisma.tenant.findMany({
      where: { deletedAt: null },
      orderBy: { createdAt: 'desc' },
      take: 5,
      include: { subscription: true },
    })

    return NextResponse.json({
      stats: {
        tenants: tenantCount,
        activeTenants: activeTenantCount,
        leads: leadCount,
        users: userCount,
        subscriptions: subscriptionCount,
      },
      tenants: recentTenants.map((tenant) => ({
        id: tenant.id,
        name: tenant.name,
        slug: tenant.slug,
        plan: tenant.subscription?.planTier ?? 'STARTER',
        status: tenant.isActive ? 'Active' : 'Suspended',
        createdAt: tenant.createdAt.toISOString(),
      })),
    })
  } catch (error) {
    return NextResponse.json({ message: 'Unable to load admin overview' }, { status: 500 })
  }
}
