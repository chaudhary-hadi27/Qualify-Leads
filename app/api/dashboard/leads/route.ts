import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const leads = await prisma.lead.findMany({
      where: { deletedAt: null },
      orderBy: { createdAt: 'desc' },
      take: 25,
      include: { assignedAgent: true },
    })

    return NextResponse.json({
      leads: leads.map((lead) => ({
        id: lead.id,
        name: lead.prospectName,
        email: lead.prospectEmail,
        phone: lead.prospectPhone,
        budget: `${lead.budgetCurrency} ${lead.budgetMax?.toLocaleString() ?? '—'}`,
        location: lead.preferredAreas[0] ?? 'Dubai',
        intent: lead.transactionType ?? 'SALE',
        qualification: lead.isQualified ? 'QUALIFIED' : 'ACTIVE',
        score: lead.qualificationScore ?? 0,
        status: lead.isQualified ? 'QUALIFIED' : 'ACTIVE',
        agentName: lead.assignedAgent?.fullName ?? 'Unassigned',
        image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${lead.prospectName}`,
      })),
    })
  } catch (error) {
    return NextResponse.json({ message: 'Unable to load leads' }, { status: 500 })
  }
}
