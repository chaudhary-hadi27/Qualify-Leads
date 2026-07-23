export const mockLeads = [
  {
    id: '1',
    name: 'Omar Al-Fayed',
    email: 'omar.f@private-equity.ae',
    phone: '+971 50 123 4567',
    budget: 'AED 4.5M',
    location: 'Palm Jumeirah',
    intent: 'BUYING',
    qualification: 'QUALIFIED',
    score: 94,
    source: 'Instagram Ads',
    status: 'QUALIFIED',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Omar',
  },
  {
    id: '2',
    name: 'Elena Rossi',
    email: 'e.rossi@milan-design.it',
    phone: '+39 340 987 6543',
    budget: 'AED 750K',
    location: 'Dubai Marina',
    intent: 'RENTING',
    qualification: 'QUALIFIED',
    score: 82,
    source: 'Property Finder',
    status: 'ACTIVE',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena',
  },
  {
    id: '3',
    name: 'David Chen',
    email: 'wei.chen@shanghai.net',
    phone: '+86 139 2233 4455',
    budget: 'AED 12.2M',
    location: 'Downtown Dubai',
    intent: 'BUYING',
    qualification: 'QUALIFIED',
    score: 98,
    source: 'Direct Search',
    status: 'QUALIFIED',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
  },
  {
    id: '4',
    name: 'Alexander Volkov',
    email: 'volkov.a@investcorp.com',
    phone: '+971 50 123 4567',
    budget: 'AED 24.5M',
    location: 'Palm Jumeirah',
    intent: 'BUYING',
    qualification: 'IMMEDIATE',
    score: 92,
    source: 'Instagram Ads',
    status: 'QUALIFIED',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alexander',
  },
  {
    id: '5',
    name: 'Sofia Bianchi',
    email: 's.bianchi@milano-design.it',
    phone: '+39 340 987 6543',
    budget: 'AED 12M',
    location: 'Downtown Dubai',
    intent: 'RENTING',
    qualification: 'ACTIVE',
    score: 78,
    source: 'Direct Search',
    status: 'ACTIVE',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia',
  },
]

export const mockMetrics = {
  totalLeads: 1248,
  leadChange: 3.2,
  qualifiedLeads: 856,
  qualifiedChange: 18,
  conversionRate: 68.5,
  conversionChange: 2.1,
  activeChats: 42,
  pipelineValue: 'AED 142.5M',
}

export const mockLeadsOverTime = [
  { month: 'Mon', organic: 400, ai: 240 },
  { month: 'Tue', organic: 300, ai: 221 },
  { month: 'Wed', organic: 200, ai: 229 },
  { month: 'Thu', organic: 278, ai: 200 },
  { month: 'Fri', organic: 189, ai: 229 },
  { month: 'Sat', organic: 239, ai: 220 },
  { month: 'Sun', organic: 349, ai: 210 },
]

export const mockLeadsByIntent = [
  { name: 'Buying', value: 54 },
  { name: 'Renting', value: 32 },
  { name: 'Selling', value: 14 },
]

export const mockConversionFunnel = [
  { stage: 'Total Inbound', value: 1012, description: 'Organic & Paid sources' },
  { stage: 'Engaged', value: 849, description: 'Initial AI screening passed' },
  { stage: 'Qualified', value: 856, description: 'Ready for broker handoff' },
]

export const mockTopNeighborhoods = [
  { neighborhood: 'Downtown Dubai', leads: 428 },
  { neighborhood: 'Palm Jumeirah', leads: 312 },
  { neighborhood: 'Dubai Marina', leads: 285 },
  { neighborhood: 'Business Bay', leads: 194 },
  { neighborhood: 'Emirates Hills', leads: 86 },
]

export const mockAnalyticsMetrics = [
  { label: 'Average Budget', value: 'AED 3.2M', change: '+12%' },
  { label: 'Min Budget', value: 'AED 750K', change: null },
  { label: 'Max Budget', value: 'AED 25M', change: null },
  { label: 'Total Pipeline', value: 'AED 142.5M', change: null, highlight: true },
]

export const mockTeamMembers = [
  {
    id: '1',
    name: 'Zayed Al-Mansoori',
    email: 'zayed@dubairealty.ae',
    role: 'ADMIN',
    lastActive: 'Online now',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zayed',
  },
  {
    id: '2',
    name: 'Sarah Jenkins',
    email: 's.jenkins@dubairealty.ae',
    role: 'AGENT',
    lastActive: '2 hours ago',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  },
  {
    id: '3',
    name: 'Marcus Ben-Ari',
    email: 'marcus@dubairealty.ae',
    role: 'MANAGER',
    lastActive: 'Oct 10, 14:30',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
  },
  {
    id: '4',
    name: 'Layla Ahmed',
    email: 'layla.a@dubairealty.ae',
    role: 'AGENT',
    lastActive: 'Yesterday',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Layla',
  },
]

export const mockConversations = [
  {
    id: '1',
    leadName: 'Sarah Jenkins',
    leadProfile: 'Lead Profile • Active now',
    budget: 'AED 8.5M',
    intent: 'Buying',
    location: 'Dubai Marina',
    moveIn: '1 Month',
    intent2: 'QUALIFIED',
    messages: [
      {
        id: '1',
        sender: 'user',
        text: 'I\'m looking for a 3-bedroom apartment with a sea view.',
        time: '10:04 AM',
      },
      {
        id: '2',
        sender: 'ai',
        text: 'Excellent choice, Sarah. I\'ve noted your preference for Dubai Marina. What\'s your preferred move-in timeline?',
        time: '10:25 AM',
      },
      {
        id: '3',
        sender: 'user',
        text: 'As soon as possible, ideally within the next month.',
        time: '10:25 AM',
      },
      {
        id: '4',
        sender: 'ai',
        text: 'Perfect. That fits well within our current listings. Are you interested in premium amenities like private beach access?',
        time: '10:26 AM',
      },
    ],
  },
]

export const mockChatInterfaceExample = {
  title: 'Pre-Qualification Engine',
  subtitle: 'Layla only qualifies — your agents always close.',
  description: 'Layla works 24/7 in your voice, ensuring every lead is ready for your team by gathering critical data points automatically.',
  messages: [
    { sender: 'user', text: 'Hi, I saw a 3-bed villa in Dubai Hills on your website. Is it still available?' },
    { sender: 'ai', text: 'Yes! We have two 3-bed units available in Maple 2. To help you better, what\'s your approximate budget for this purchase?', time: '10:04 AM' },
    { sender: 'user', text: 'Around 4.5M to 5M AED. We\'re looking to move before the new school term in September.', time: '10:05 AM' },
    { sender: 'ai', text: 'Perfect. That fits well within our current listings. Are you interested in premium amenities like private beach access?', time: '10:26 AM' },
  ],
  benefits: [
    { icon: '✓', text: 'Budget Range' },
    { icon: '✓', text: 'Location Preference' },
    { icon: '✓', text: 'Purchase Intent' },
    { icon: '✓', text: 'Move Timeline' },
  ],
}
