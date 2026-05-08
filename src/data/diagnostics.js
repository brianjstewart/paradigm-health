export const diagnosticServices = [
  {
    id: 'dexa',
    name: 'DEXA Body Composition Scan',
    price: '$150',
    description: 'BMI is a ratio of height and weight — it cannot distinguish muscle from fat, and it cannot tell you where fat is stored. DEXA scanning provides a precise measurement of lean mass, fat mass, and bone mineral density by body segment. This is the data that predicts metabolic health and long-term mobility far more accurately than BMI. A single DEXA scan establishes the baseline we manage throughout your care.', // [copy production task — replace with final clinical description]
    imageSrc: null,  // use placeholder until asset processed
    imageAlt: "DEXA body composition scanning machine at Paradigm Health's Franklin Tennessee facility",
    bookingLabel: 'Book This Assessment',
    bookingHref: '#booking',
    memberDiscount: '10-20%', // [confirm exact discount with client]
  },
  {
    id: 'vo2max',
    name: 'VO2max Cardiovascular Test',
    price: '$150',
    description: "VO2max — your body's maximum oxygen utilization rate — is the single strongest predictor of cardiovascular mortality across all populations studied. A low VO2max increases all-cause mortality risk more than smoking. Most physicians have never ordered a VO2max test for a healthy patient. We consider it a non-negotiable part of understanding where you stand and what we're protecting.", // [copy production task]
    imageSrc: null,
    imageAlt: 'Clinical VO2max cardiovascular testing station at Paradigm Health',
    bookingLabel: 'Book This Assessment',
    bookingHref: '#booking',
    memberDiscount: '10-20%',
  },
  {
    id: 'dari-motion',
    name: 'DARI-Motion Analysis',
    price: '$150',
    description: 'DARI-Motion captures a full biomechanical profile using 3D motion analysis — joint load patterns, compensation behaviors, movement quality, and injury risk indicators. Griffin Moore DPT, former rehabilitation director for professional athletes across five major sports, leads our DARI assessments. For members with active physical practice, this is the map of what your body is doing under load.', // [copy production task]
    imageSrc: null,
    imageAlt: 'DARI-Motion biomechanical analysis studio at Paradigm Health',
    bookingLabel: 'Book This Assessment',
    bookingHref: '#booking',
    memberDiscount: '10-20%',
  },
];
