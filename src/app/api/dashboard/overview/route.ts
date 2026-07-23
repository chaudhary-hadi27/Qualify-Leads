import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const [leadCount, qualifiedCount, activeChatCount, tenantCount, subscriptionCount] = await Promise.all([
      prisma.lead.count({ where: { deletedAt: null } }),
      prisma.lead.count({ where: { deletedAt: null, isQualified: true } }),
      prisma.chatSession.count({ where: { status: 'ACTIVE' } }),
      prisma.tenant.count({ where: { deletedAt: null } }),
      prisma.paddleSubscription.count(),
    ])

    const recentLeads = await prisma.lead.findMany({
      where: { deletedAt: null },
      orderBy: { createdAt: 'desc' },
      take: 5,
      include: { assignedAgent: true },
    })

    return NextResponse.json({
      metrics: {
        totalLeads: leadCount,
        qualifiedLeads: qualifiedCount,
        activeChats: activeChatCount,
        activeTenants: tenantCount,
        subscriptions: subscriptionCount,
      },
      recentLeads: recentLeads.map((lead) => ({
        id: lead.id,
        name: lead.prospectName,
        email: lead.prospectEmail,
        phone: lead.prospectPhone,
        budget: `${lead.budgetCurrency} ${lead.budgetMax?.toLocaleString() ?? '—'}`,
        location: lead.preferredAreas[0] ?? 'Dubai',
        intent: lead.transactionType ?? 'SALE',
        qualification: lead.isQualified ? 'QUALIFIED' : 'ACTIVE',
        score: lead.qualificationScore ?? 0,
        image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${lead.prospectName}`,
      })),
    })
  } catch (error) {
    return NextResponse.json({ message: 'Unable to load dashboard data' }, { status: 500 })
  }
}
