export const AGE_GROUPS = [
  {
    id: 'young-explorers',
    ageRange: '13–17',
    title: 'Young Explorers',
    eyebrow: 'YOUNG EXPLORERS',
    cardBg: '#e4def1',
    chapterBg: '#dceaf0',
    illustrationIndex: 0,
    defaultLifestyle: 'School student',
    navFontSize: 11,
    navTabs: [
      { id: 'today', label: 'Today' },
      { id: 'footprint', label: 'Footprint' },
      { id: 'challenges', label: 'Challenges' },
      { id: 'you', label: 'You' },
    ],
    header: {
      greeting: 'Hey, little changemaker.',
      subtitle: 'Your planet is growing with you.',
    },
    hero: {
      badge: 'LEVEL 04 · LITTLE FOREST',
      titleLines: ['Look at you', 'grow!'],
      choicesCount: 3,
      points: 80,
      pointsGoal: 120,
      streakDays: 5,
      badgesCount: 3,
    },
    missionsTitle: 'Today’s little missions',
    missions: [
      {
        id: 'ye-bottle',
        title: 'Refill, not landfill',
        subtitle: 'Use your bottle today',
        points: 20,
        icon: 'drop',
        tileBg: '#dceaf0',
        completed: false,
        explanation:
          'Skipping one single-use plastic bottle saves around 82 g CO₂e and keeps plastic out of drains and oceans.',
      },
      {
        id: 'ye-route',
        title: 'Take the scenic route',
        subtitle: 'Walk or cycle to school',
        points: 30,
        icon: 'bike',
        tileBg: '#dce7cf',
        completed: false,
        explanation:
          'A 2 km walk or cycle ride instead of a car drop-off avoids roughly 0.4 kg CO₂e per trip.',
      },
      {
        id: 'ye-lights',
        title: 'Power-down patrol',
        subtitle: 'Switch off fans & lights leaving a room',
        points: 15,
        icon: 'bolt',
        tileBg: '#f2d5c3',
        completed: true,
        explanation:
          'Turning off unused lights and chargers cuts wasted electricity every single day.',
      },
    ],
    quiz: {
      eyebrow: 'THE 30-SECOND QUIZ',
      questionLines: ['Can a banana peel', 'help your garden?'],
      options: [
        {
          id: 'yes',
          label: 'Yes! Compost feeds soil microbes',
          correct: true,
          feedback:
            'Spot on! Composting peels returns potassium to the soil and keeps methane out of landfills.',
        },
        {
          id: 'no',
          label: 'No, fruit scraps belong in regular trash',
          correct: false,
          feedback:
            'Actually, fruit scraps break down cleanly in compost and help plants grow stronger!',
        },
      ],
    },
    tinyFact:
      'Tiny fact: trees share nutrients through a hidden network beneath the soil.',
    questions: [
      {
        id: 'ye-commute',
        prompt: 'How do you usually get to school?',
        options: [
          { id: 'walk-bike', label: 'Walk or cycle', deltaPoints: 10, kgEstimate: 0.2 },
          { id: 'bus', label: 'School bus or public transit', deltaPoints: 5, kgEstimate: 1.1 },
          { id: 'car', label: 'Car drop-off', deltaPoints: 0, kgEstimate: 2.6 },
        ],
      },
      {
        id: 'ye-bottle-habit',
        prompt: 'What do you carry for water at school?',
        options: [
          { id: 'reusable', label: 'My own refillable bottle', deltaPoints: 10, kgEstimate: 0.1 },
          { id: 'sometimes', label: 'Sometimes refillable, sometimes packaged', deltaPoints: 5, kgEstimate: 0.6 },
          { id: 'packaged', label: 'Mostly disposable bottles', deltaPoints: 0, kgEstimate: 1.2 },
        ],
      },
      {
        id: 'ye-screen',
        prompt: 'After homework or gaming, what happens to devices?',
        options: [
          { id: 'off', label: 'Switched off & unplugged', deltaPoints: 10, kgEstimate: 0.4 },
          { id: 'sleep', label: 'Left on sleep mode', deltaPoints: 0, kgEstimate: 0.9 },
        ],
      },
    ],
    footprintSummary: {
      heading: 'How your daily choices add up',
      unitLabel: 'kg CO₂e / week',
      baseWeeklyKg: 14.8,
      goalKg: 18,
      categories: [
        { name: 'School Travel', kg: 4.2, color: '#dce7cf', tip: 'Walking or cycling twice a week keeps this low.' },
        { name: 'Food & Snacks', kg: 5.4, color: '#f2d5c3', tip: 'Homemade tiffins skip plastic wrappers.' },
        { name: 'Devices & Lights', kg: 3.1, color: '#e4def1', tip: 'Unplugging chargers saves standby power.' },
        { name: 'Supplies & Gear', kg: 2.1, color: '#dceaf0', tip: 'Reusing notebooks and bags makes a real dent.' },
      ],
      explanationTitle: 'What does 1 kg of CO₂e look like?',
      explanationBody:
        'Think of 1 kg of CO₂e as roughly a 5 km car ride or charging a tablet every day for a month. Every small swap keeps your Little Forest thriving!',
    },
    recommendations: [
      {
        id: 'ye-rec-1',
        title: 'Pack a zero-waste tiffin',
        description: 'Swap foil or plastic wrap for a steel box 3 days this week.',
        impact: 'Saves ~0.5 kg CO₂e',
      },
      {
        id: 'ye-rec-2',
        title: 'Start a window-sill herb pot',
        description: 'Use kitchen compost scraps to grow mint or basil at home.',
        impact: '+25 planet points',
      },
    ],
    notifications: [
      { id: 'n1', title: '5-day streak!', body: 'You logged kind planet choices 5 days in a row.' },
      { id: 'n2', title: '40 points to Level 05', body: 'Complete Refill & Scenic Route today to grow your forest.' },
    ],
  },

  {
    id: 'campus',
    ageRange: '18–25',
    title: 'Campus Lifestyle',
    eyebrow: 'CAMPUS LIFESTYLE',
    cardBg: '#dceaf0',
    chapterBg: '#dce7cf',
    illustrationIndex: 1,
    defaultLifestyle: 'College student',
    navFontSize: 11,
    navTabs: [
      { id: 'today', label: 'Today' },
      { id: 'footprint', label: 'Footprint' },
      { id: 'challenges', label: 'Challenges' },
      { id: 'you', label: 'You' },
    ],
    header: {
      greeting: 'A lighter week, Maya.',
      subtitle: 'Less carbon. More campus adventures.',
    },
    hero: {
      eyebrow: 'YOUR WEEK, A LITTLE LIGHTER',
      value: 28.4,
      unit: 'kg CO₂e',
      trend: '↘ 12% vs last week',
      goalText: 'Weekly goal: under 35 kg',
      goalKg: 35,
    },
    footprintHeading: 'Your campus footprint',
    categories: [
      { id: 'travel', label: 'Travel', value: '8.2 kg', kg: 8.2, icon: 'bike', bg: '#dce7cf' },
      { id: 'food', label: 'Food', value: '11.6 kg', kg: 11.6, icon: 'food', bg: '#f2d5c3' },
      { id: 'hostel', label: 'Hostel', value: '5.1 kg', kg: 5.1, icon: 'bolt', bg: '#e4def1' },
      { id: 'shopping', label: 'Shopping', value: '3.5 kg', kg: 3.5, icon: 'bag', bg: '#dceaf0' },
    ],
    challenge: {
      eyebrow: 'THIS WEEK’S COLLECTIVE CHALLENGE',
      title: 'A week on two wheels.',
      description: 'Cycle to campus 3 times. You’re 2 rides in!',
      completedCount: 2,
      totalCount: 3,
    },
    walletTip: {
      title: 'Good for your wallet, too.',
      lines: ['Bring lunch twice this week.', 'Save about ₹240 & skip the packaging.'],
      detail:
        'Canteen takeaway containers and delivery bags add ~0.6 kg CO₂e per meal. Packing lunch from home or mess saves both money and single-use waste.',
    },
    missions: [
      {
        id: 'ca-ride',
        title: 'Cycle ride #3 to campus',
        subtitle: 'Complete this week’s two-wheels challenge',
        points: 40,
        icon: 'bike',
        tileBg: '#dce7cf',
        completed: false,
        explanation: 'Swapping one auto or cab commute for cycling cuts ~1.8 kg CO₂e.',
      },
      {
        id: 'ca-lunch',
        title: 'Bring lunch in a reusable box',
        subtitle: 'Save ₹120 & skip delivery packaging',
        points: 25,
        icon: 'food',
        tileBg: '#f2d5c3',
        completed: false,
        explanation: 'Reduces food packaging waste and delivery trip emissions.',
      },
      {
        id: 'ca-laundry',
        title: 'Cold-water hostel laundry',
        subtitle: 'Wash on cold & line-dry on balcony',
        points: 20,
        icon: 'bolt',
        tileBg: '#e4def1',
        completed: true,
        explanation: 'Up to 75% of laundry energy goes to heating water.',
      },
    ],
    questions: [
      {
        id: 'ca-commute',
        prompt: 'How do you travel between hostel/home and classes?',
        options: [
          { id: 'walk-cycle', label: 'Walk or bicycle', deltaKg: -2.0 },
          { id: 'shuttle-metro', label: 'Campus shuttle or metro/bus', deltaKg: 0 },
          { id: 'two-wheeler', label: 'Scooter or cab rides', deltaKg: 3.4 },
        ],
      },
      {
        id: 'ca-meals',
        prompt: 'How often do you order food delivery in a week?',
        options: [
          { id: 'rarely', label: '0–1 times (mostly mess / home food)', deltaKg: -1.5 },
          { id: 'moderate', label: '2–3 times a week', deltaKg: 0 },
          { id: 'frequent', label: '4+ times a week', deltaKg: 2.8 },
        ],
      },
      {
        id: 'ca-hostel',
        prompt: 'What is your dorm/hostel cooling & power routine?',
        options: [
          { id: 'fan-smart', label: 'Mostly fan + natural ventilation', deltaKg: -1.2 },
          { id: 'ac-timed', label: 'AC on timer (under 4 hrs/day)', deltaKg: 0 },
          { id: 'ac-long', label: 'AC running most evenings & nights', deltaKg: 2.5 },
        ],
      },
    ],
    footprintSummary: {
      heading: 'Why your campus week is 28.4 kg',
      explanationTitle: 'Food & travel drive 70% of campus emissions',
      explanationBody:
        'At 28.4 kg CO₂e this week, you are comfortably below your 35 kg goal. Delivery packaging and meat-heavy canteen meals make up your Food share (11.6 kg), while cycling kept Travel down to 8.2 kg.',
    },
    recommendations: [
      {
        id: 'ca-rec-1',
        title: 'Carry a collapsible coffee cup',
        description: 'Skip disposable paper-lined cups at campus cafés.',
        impact: 'Saves ~0.4 kg CO₂e/week',
      },
      {
        id: 'ca-rec-2',
        title: 'Textbook swap or digital notes',
        description: 'Share semester reference books within your department group.',
        impact: 'Saves ₹900+ & paper waste',
      },
    ],
    notifications: [
      { id: 'cn1', title: '1 ride left in Two Wheels!', body: 'One more cycle trip finishes the collective campus challenge.' },
      { id: 'cn2', title: '12% lighter than last week', body: 'You dropped from 32.3 kg to 28.4 kg CO₂e.' },
    ],
  },

  {
    id: 'working',
    ageRange: '26–45',
    title: 'Working Lifestyle',
    eyebrow: 'WORKING LIFESTYLE',
    cardBg: '#f2d5c3',
    chapterBg: '#f2d5c3',
    illustrationIndex: 2,
    defaultLifestyle: 'Working professional',
    navFontSize: 11,
    navTabs: [
      { id: 'today', label: 'Today' },
      { id: 'footprint', label: 'Footprint' },
      { id: 'challenges', label: 'Challenges' },
      { id: 'you', label: 'You' },
    ],
    header: {
      greeting: 'Make room for better.',
      subtitle: 'Your everyday impact, thoughtfully tracked.',
    },
    monthly: {
      heading: 'Your monthly footprint',
      monthLabel: 'Nov 2026',
      value: 286,
      unit: 'kg CO₂e',
      trend: '↘ 10% from October',
      donutLabel: 'A little lighter',
    },
    categories: [
      { id: 'electricity', label: 'Electricity', value: '112 kg', kg: 112, icon: 'bolt', markerColor: '#24483e' },
      { id: 'commuting', label: 'Commuting', value: '84 kg', kg: 84, icon: 'car', markerColor: '#a8c39b' },
      { id: 'shopping', label: 'Shopping', value: '54 kg', kg: 54, icon: 'bag', markerColor: '#f2d5c3' },
      { id: 'travel', label: 'Travel', value: '36 kg', kg: 36, icon: 'plane', markerColor: '#e4def1' },
    ],
    recommendationSectionTitle: 'A better fit for your day',
    featuredRecommendation: {
      eyebrow: 'PICKED FOR YOUR ROUTINE',
      title: 'Try a car-free Friday.',
      bodyLines: ['Your 8 km commute could save', 'about 2.4 kg CO₂e each trip.'],
      detail:
        'Switching just one weekly 8 km round-trip car commute to metro, carpool, or WFH trims ~10 kg CO₂e per month and lowers fuel spend.',
    },
    secondaryRecommendation: {
      title: 'Small switch. Lower bills.',
      subtitle: 'Try switching off standby devices.',
      detail:
        'Home office monitors, routers, TV boxes, and microwaves on standby quietly add 6–10% to monthly household electricity.',
    },
    missions: [
      {
        id: 'wk-friday',
        title: 'Car-free Friday commute',
        subtitle: 'Metro, bus, carpool, or work from home',
        points: 50,
        icon: 'car',
        tileBg: '#dce7cf',
        completed: false,
        explanation: 'Avoids ~2.4 kg CO₂e per 8 km round-trip.',
      },
      {
        id: 'wk-standby',
        title: 'Switch off standby power strip',
        subtitle: 'Shut down desk & living-room strips at night',
        points: 30,
        icon: 'bolt',
        tileBg: '#f2d5c3',
        completed: false,
        explanation: 'Cuts phantom load on your 112 kg monthly electricity footprint.',
      },
      {
        id: 'wk-batch',
        title: 'Batch weekly deliveries',
        subtitle: 'Combine online orders into one delivery slot',
        points: 25,
        icon: 'bag',
        tileBg: '#e4def1',
        completed: true,
        explanation: 'Fewer courier trips lower your Shopping footprint.',
      },
    ],
    questions: [
      {
        id: 'wk-commute',
        prompt: 'What is your primary work commute?',
        options: [
          { id: 'remote-transit', label: 'Hybrid / Metro or public transit', deltaKg: -18 },
          { id: 'car-short', label: 'Personal car (under 10 km/day)', deltaKg: 0 },
          { id: 'car-long', label: 'Personal car (10+ km/day)', deltaKg: 28 },
        ],
      },
      {
        id: 'wk-home-energy',
        prompt: 'How is home electricity used during work hours?',
        options: [
          { id: 'efficient', label: 'Natural light + energy-saver appliances', deltaKg: -14 },
          { id: 'standard', label: 'Moderate AC / laptop setup', deltaKg: 0 },
          { id: 'heavy', label: 'Full-day AC & multiple screens', deltaKg: 22 },
        ],
      },
      {
        id: 'wk-shopping',
        prompt: 'How often do you buy new clothes, gadgets, or impulse orders?',
        options: [
          { id: 'mindful', label: 'Mindful — only when needed', deltaKg: -10 },
          { id: 'monthly', label: 'A few items each month', deltaKg: 0 },
          { id: 'weekly', label: 'Weekly online shopping', deltaKg: 16 },
        ],
      },
    ],
    footprintSummary: {
      heading: 'Understanding your 286 kg month',
      explanationTitle: 'Electricity (39%) & Commuting (29%) lead your impact',
      explanationBody:
        'Your monthly footprint dropped 10% from October (318 kg → 286 kg). Focusing on standby home-office loads and one car-free commute day each week gives the biggest leverage without disrupting your schedule.',
    },
    recommendations: [
      {
        id: 'wk-rec-1',
        title: 'Set AC to 24°C–25°C',
        description: 'Each degree higher cuts cooling electricity by roughly 6%.',
        impact: 'Saves ~11 kg CO₂e/month',
      },
      {
        id: 'wk-rec-2',
        title: 'Direct train over short-haul flight',
        description: 'For weekend regional trips, rail cuts travel emissions by 70%+.',
        impact: 'Saves ~24 kg CO₂e/trip',
      },
    ],
    notifications: [
      { id: 'wn1', title: '10% reduction in November', body: 'You are on track for your lightest quarter this year.' },
      { id: 'wn2', title: 'Car-free Friday reminder', body: 'Save ~2.4 kg CO₂e on tomorrow’s commute.' },
    ],
  },

  {
    id: 'everyday',
    ageRange: '46+',
    title: 'Everyday Living',
    eyebrow: 'EVERYDAY LIVING',
    cardBg: '#e4def1',
    chapterBg: '#e4def1',
    illustrationIndex: 3,
    defaultLifestyle: 'Homemaker',
    navFontSize: 12,
    navTabs: [
      { id: 'today', label: 'Today' },
      { id: 'energy', label: 'Energy' },
      { id: 'habits', label: 'Habits' },
      { id: 'you', label: 'You' },
    ],
    header: {
      greeting: 'A good day starts at home.',
      subtitle: 'Simple choices. Lasting care.',
    },
    hero: {
      eyebrow: 'HOME, A LITTLE GREENER',
      titleLines: ['Small habits.', 'A happy home.'],
      habitsDone: 2,
      habitsTotal: 3,
    },
    energyHeading: 'Your household energy',
    energyCard: {
      title: 'Today’s electricity',
      value: 7.2,
      unit: 'kWh',
      deltaBadge: '8% less',
      deltaSubtext: 'than yesterday',
    },
    habitSectionTitle: 'One kind thing today',
    featuredHabit: {
      id: 'ev-sunshine',
      title: 'Let the sunshine in',
      subtitle: 'Open curtains. Switch off a light.',
      completed: true,
      explanation: 'Daylight naturally warms and brightens living rooms while saving daytime lighting energy.',
    },
    wisdomCard: {
      title: 'A little garden wisdom',
      lines: ['Water in the early morning.', 'Less evaporation, happier plants.'],
    },
    missions: [
      {
        id: 'ev-sunshine',
        title: 'Let the sunshine in',
        subtitle: 'Open curtains. Switch off a light.',
        points: 20,
        icon: 'check',
        tileBg: '#dce7cf',
        completed: true,
        explanation: 'Natural daylight keeps rooms bright without flipping on overhead bulbs.',
      },
      {
        id: 'ev-water',
        title: 'Early-morning garden watering',
        subtitle: 'Water plants before 8 AM to reduce evaporation',
        points: 20,
        icon: 'drop',
        tileBg: '#f2d5c3',
        completed: true,
        explanation: 'Cool morning soil absorbs up to 30% more moisture than midday watering.',
      },
      {
        id: 'ev-cook',
        title: 'Cover pots while cooking',
        subtitle: 'Lids trap heat and cook meals 20% faster',
        points: 25,
        icon: 'bolt',
        tileBg: '#dceaf0',
        completed: false,
        explanation: 'Simmering with a lid saves kitchen gas or induction electricity.',
      },
    ],
    questions: [
      {
        id: 'ev-cooling',
        prompt: 'How do you keep your home comfortable during the day?',
        options: [
          { id: 'breeze', label: 'Cross-ventilation, curtains & ceiling fans', deltaKwh: -0.9 },
          { id: 'balanced', label: 'Fans most of the day, AC in evenings', deltaKwh: 0 },
          { id: 'ac-day', label: 'AC running through the afternoon', deltaKwh: 1.6 },
        ],
      },
      {
        id: 'ev-kitchen',
        prompt: 'Which daily kitchen habit feels easiest for your household?',
        options: [
          { id: 'local-fresh', label: 'Fresh local produce & zero leftovers wasted', deltaKwh: -0.4 },
          { id: 'mixed', label: 'Mix of fresh cooking & packaged groceries', deltaKwh: 0 },
        ],
      },
      {
        id: 'ev-water',
        prompt: 'How are outdoor plants or balcony pots watered?',
        options: [
          { id: 'morning-reuse', label: 'Morning watering / reused rinse water', deltaKwh: -0.3 },
          { id: 'standard', label: 'Regular tap watering whenever needed', deltaKwh: 0 },
        ],
      },
    ],
    footprintSummary: {
      heading: 'A calm look at today’s home energy',
      explanationTitle: '7.2 kWh equals about 5.9 kg CO₂e today',
      explanationBody:
        'Household electricity is down 8% from yesterday (7.8 kWh → 7.2 kWh). Running the washing machine with full loads, air-drying clothes in the sun, and keeping geysers on a short timer keep bills and emissions gentle.',
    },
    recommendations: [
      {
        id: 'ev-rec-1',
        title: 'Air-dry laundry in afternoon sun',
        description: 'Skip the tumble dryer and enjoy fresh, sun-warmed linens.',
        impact: 'Saves ~1.8 kWh per load',
      },
      {
        id: 'ev-rec-2',
        title: 'Reuse vegetable-rinse water',
        description: 'Keep a small jug by the sink for balcony pots and garden beds.',
        impact: 'Saves ~15 L water daily',
      },
    ],
    notifications: [
      { id: 'en1', title: 'Electricity down 8%', body: 'Today’s household reading is 7.2 kWh vs 7.8 kWh yesterday.' },
      { id: 'en2', title: '2 of 3 daily habits done', body: 'One more gentle habit completes today’s home circle.' },
    ],
  },
];

export const LIFESTYLE_OPTIONS = [
  'School student',
  'College student',
  'Working professional',
  'Homemaker',
  'Other',
];

export function getAgeGroupConfig(ageGroupId) {
  return AGE_GROUPS.find((group) => group.id === ageGroupId) || AGE_GROUPS[1];
}
