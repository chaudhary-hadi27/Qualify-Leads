import { prisma } from './prisma'

async function main() {
  const tenant = await prisma.tenant.upsert({
    where: { slug: 'dubai-hq' },
    update: {},
    create: {
      id: '11111111-1111-1111-1111-111111111111',
      name: 'Dubai HQ Realty',
      slug: 'dubai-hq',
      country: 'AE',
      isActive: true,
      retentionDays: 180,
    },
  })

  const admin = await prisma.user.upsert({
    where: { tenantId_email: { tenantId: tenant.id, email: 'admin@dubaihq.ae' } },
    update: {},
    create: {
      id: '22222222-2222-2222-2222-222222222222',
      tenantId: tenant.id,
      fullName: 'Zayed Al Mansoori',
      email: 'admin@dubaihq.ae',
      passwordHash: 'demo-hash',
      phone: '+971501234567',
      role: 'OWNER',
      isActive: true,
    },
  })

  const agent = await prisma.user.upsert({
    where: { tenantId_email: { tenantId: tenant.id, email: 'agent@dubaihq.ae' } },
    update: {},
    create: {
      id: '33333333-3333-3333-3333-333333333333',
      tenantId: tenant.id,
      fullName: 'Sarah Jenkins',
      email: 'agent@dubaihq.ae',
      passwordHash: 'demo-hash',
      phone: '+971503456789',
      role: 'AGENT',
      isActive: true,
    },
  })

  await prisma.paddleSubscription.upsert({
    where: { tenantId: tenant.id },
    update: {},
    create: {
      id: '44444444-4444-4444-4444-444444444444',
      tenantId: tenant.id,
      subscriptionId: 'sub_demo_001',
      customerId: 'cust_demo_001',
      planTier: 'ELITE',
      planStatus: 'ACTIVE',
      currentPeriodStart: new Date('2026-01-01T00:00:00.000Z'),
      currentPeriodEnd: new Date('2026-12-31T00:00:00.000Z'),
      cancelAtPeriodEnd: false,
    },
  })

  const leads = [
    {
      id: '55555555-5555-5555-5555-555555555555',
      tenantId: tenant.id,
      assignedAgentId: agent.id,
      prospectName: 'Omar Al Fayed',
      prospectPhone: '+971501234567',
      prospectEmail: 'omar@private-equity.ae',
      source: 'WHATSAPP' as const,
      propertyType: 'APARTMENT' as const,
      transactionType: 'SALE' as const,
      preferredAreas: ['Palm Jumeirah', 'Dubai Marina'],
      bedrooms: 3,
      budgetMin: 4500000,
      budgetMax: 6000000,
      budgetCurrency: 'AED' as const,
      isQualified: true,
      qualificationScore: 94,
      notes: 'High intent buyer, sea-view preference and immediate move timeline.',
    },
    {
      id: '66666666-6666-6666-6666-666666666666',
      tenantId: tenant.id,
      assignedAgentId: agent.id,
      prospectName: 'Elena Rossi',
      prospectPhone: '+393409876543',
      prospectEmail: 'elena@rossi.it',
      source: 'PROPERTY_PORTAL' as const,
      propertyType: 'VILLA' as const,
      transactionType: 'RENTAL' as const,
      preferredAreas: ['Dubai Hills'],
      bedrooms: 4,
      budgetMin: 750000,
      budgetMax: 900000,
      budgetCurrency: 'AED' as const,
      isQualified: false,
      qualificationScore: 78,
      notes: 'Family relocation with school district priority.',
    },
    {
      id: '77777777-7777-7777-7777-777777777777',
      tenantId: tenant.id,
      assignedAgentId: admin.id,
      prospectName: 'David Chen',
      prospectPhone: '+8613922334455',
      prospectEmail: 'david@shanghai.net',
      source: 'WEBSITE' as const,
      propertyType: 'PENTHOUSE' as const,
      transactionType: 'SALE' as const,
      preferredAreas: ['Downtown Dubai'],
      bedrooms: 4,
      budgetMin: 12000000,
      budgetMax: 15000000,
      budgetCurrency: 'AED' as const,
      isQualified: true,
      qualificationScore: 98,
      notes: 'Investor seeking premium trophy asset.',
    },
  ]

  for (const lead of leads) {
    await prisma.lead.upsert({
      where: { id: lead.id },
      update: {},
      create: lead,
    })
  }

  const session = await prisma.chatSession.create({
    data: {
      id: '88888888-8888-8888-8888-888888888888',
      tenantId: tenant.id,
      leadId: leads[0].id,
      sessionToken: 'session-demo-001',
      status: 'ACTIVE',
    },
  })

  await prisma.chatMessage.createMany({
    data: [
      {
        id: '99999999-9999-9999-9999-999999999999',
        tenantId: tenant.id,
        sessionId: session.id,
        sender: 'LEAD',
        content: 'I am looking for a 3-bedroom apartment with a sea view in Dubai Marina.',
        agentId: null,
      },
      {
        id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
        tenantId: tenant.id,
        sessionId: session.id,
        sender: 'AI',
        content: 'Absolutely, I can help with that. What is your preferred budget and move-in timeline?',
        agentId: null,
      },
      {
        id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
        tenantId: tenant.id,
        sessionId: session.id,
        sender: 'AGENT',
        content: 'I have shortlisted a few premium options for you. I will follow up shortly.',
        agentId: agent.id,
      },
    ],
  })

  await prisma.auditLog.createMany({
    data: [
      {
        id: 'cccccccc-cccc-cccc-cccc-cccccccccccc',
        tenantId: tenant.id,
        actorUserId: admin.id,
        entityType: 'Lead',
        entityId: leads[0].id,
        action: 'QUALIFIED',
        previousValue: { status: false },
        newValue: { status: true },
      },
      {
        id: 'dddddddd-dddd-dddd-dddd-dddddddddddd',
        tenantId: tenant.id,
        actorUserId: admin.id,
        entityType: 'Subscription',
        entityId: tenant.id,
        action: 'PLAN_UPGRADED',
        previousValue: { plan: 'GROWTH' },
        newValue: { plan: 'ELITE' },
      },
    ],
  })
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
