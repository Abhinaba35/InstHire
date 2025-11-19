const roleTemplates = [
  {
    id: 'delivery',
    name: 'Delivery Hero',
    description: 'Instant helpers for hyperlocal deliveries & fleet partners.',
    salaryRange: { min: 15000, max: 22000 },
    workHours: '8-10 hrs • Rotational shifts',
    perks: ['Fuel allowance', 'Instant joining bonus', 'Weekend surge pay'],
    recommendedSkills: ['2W driving', 'City navigation', 'Customer updates'],
    autoSummary:
      'Fast-moving delivery workforce that knows the city lanes, handles COD securely, and is verified for KYC + background checks.',
    voiceExamples: [
      'Show delivery boys in JP Nagar',
      'Filter to 10th pass only',
      'Need riders ready for night shift',
    ],
  },
  {
    id: 'retail',
    name: 'Retail Floor Ninja',
    description: 'Store and showroom assistants for sales floor operations.',
    salaryRange: { min: 14000, max: 20000 },
    workHours: '9 hrs • 6-day week',
    perks: ['Sales incentives', 'Uniform support', 'PF + ESIC ready'],
    recommendedSkills: ['POS billing', 'Customer greeting', 'Inventory restock'],
    autoSummary:
      'Trained associates who can open the store, handle billing rush, and keep shelves merchandised through the day.',
    voiceExamples: [
      'Need sales girls near Koramangala',
      'Show experienced POS cashiers',
      'Find Hindi speaking retail staff',
    ],
  },
  {
    id: 'housekeeping',
    name: 'Housekeeping Champ',
    description: 'Room attendants and facility cleaners for hotels & salons.',
    salaryRange: { min: 12000, max: 18000 },
    workHours: '8 hrs • Morning shift pref.',
    perks: ['Uniform kit', 'Food coupons', 'Attendance bonus'],
    recommendedSkills: ['Surface sanitisation', 'Laundry basics', 'Guest etiquette'],
    autoSummary:
      'Reliable staff trained on 5S standards, ready with GST bills for agencies and can join within 24 hrs.',
    voiceExamples: [
      'Show salon cleaners near Indiranagar',
      'Need women only housekeeping',
      'Find 2 yrs experience hotel housekeeping',
    ],
  },
  {
    id: 'kitchen',
    name: 'Kitchen Helper Pro',
    description: 'Back-of-house crew for prep, chopping, and dish support.',
    salaryRange: { min: 13000, max: 19000 },
    workHours: '10 hrs • Split shifts',
    perks: ['Staff meals', 'Night shift allowance', 'Food handling training'],
    recommendedSkills: ['Veg/non-veg prep', 'Inventory prep', 'Fast dish turn'],
    autoSummary:
      'Hands-on helpers who can prep mise-en-place, handle dish pit rush, and follow hygiene SOPs.',
    voiceExamples: [
      'Need 3 kitchen helpers tomorrow morning',
      'Find non-veg friendly staff in Whitefield',
      'Show chopping experts',
    ],
  },
  {
    id: 'sales',
    name: 'Hyperlocal Sales Buddy',
    description: 'Feet-on-street promoters and store footfall boosters.',
    salaryRange: { min: 16000, max: 23000 },
    workHours: 'Flexible • Field role',
    perks: ['Daily TA/DA', 'Lead bonus', 'Smartphone allowance'],
    recommendedSkills: ['Pitching', 'Lead capture', 'WhatsApp follow-ups'],
    autoSummary:
      'Energetic folks who can run micro-campaigns, capture leads via QR, and report every evening.',
    voiceExamples: [
      'Hire 5 promoters for tomorrow',
      'Show Kannada speaking sales boys',
      'Need part-time college promoters',
    ],
  },
];

module.exports = roleTemplates;


