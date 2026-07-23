import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const sessions = await prisma.chatSession.findMany({
      where: { status: { in: ['ACTIVE', 'QUALIFIED'] } },
      orderBy: { lastActive: 'desc' },
      take: 10,
      include: {
        lead: true,
        messages: {
          orderBy: { timestamp: 'asc' },
          take: 20,
        },
      },
    })

    return NextResponse.json({
      conversations: sessions.map((session) => ({
        id: session.id,
        leadName: session.lead.prospectName,
        leadProfile: `${session.lead.transactionType ?? 'SALE'} • ${session.status}`,
        budget: `${session.lead.budgetCurrency} ${session.lead.budgetMax?.toLocaleString() ?? '—'}`,
        intent: session.lead.transactionType ?? 'SALE',
        location: session.lead.preferredAreas[0] ?? 'Dubai',
        moveIn: 'As soon as possible',
        status: session.status,
        messages: session.messages.map((message) => ({
          id: message.id,
          sender: message.sender === 'LEAD' ? 'user' : message.sender === 'AGENT' ? 'agent' : 'ai',
          text: message.content,
          time: new Date(message.timestamp).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
        })),
      })),
    })
  } catch (error) {
    return NextResponse.json({ message: 'Unable to load conversations' }, { status: 500 })
  }
}
