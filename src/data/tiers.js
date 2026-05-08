// All [confirm with client] values must be filled in before /plans launches.
// Do not publish blank cells in the comparison table.
export const membershipTiers = [
  {
    id: 'life-plan',
    name: 'Life Plan',
    price: '$5,500',
    priceType: 'one-time',
    shortDescription: 'Comprehensive longevity assessment, 100+ biomarkers, and your Health Asset Management Plan. The complete picture of where you stand and how to move forward.',
    cardDescription: 'Comprehensive longevity assessment, 100+ biomarkers, and your Health Asset Management Plan. The complete picture of where you stand and how to move forward.',
    features: {
      intakeAssessment: true,
      hamPlan: true,
      annualHamReview: false,
      primaryCare: false,
      physicianVisitsPerYear: '', // [confirm]
      directPhysicianAccess: false,
      careCoordinator: false,
      physicalTherapyIntegration: false,
      homeVisits: false,
      alaCarteDiscount: '10%', // [confirm]
    },
  },
  {
    id: 'life-coach',
    name: 'Life Coach',
    price: '$8,250',
    priceType: 'per year',
    shortDescription: "Ongoing longevity optimization with Paradigm's physicians. Designed for members who have a primary care physician and want expert longevity guidance alongside it.",
    cardDescription: "Ongoing longevity optimization with Paradigm's physicians. Designed for members who have a primary care physician and want expert longevity guidance alongside it.",
    features: {
      intakeAssessment: true,
      hamPlan: true,
      annualHamReview: true,
      primaryCare: false,
      physicianVisitsPerYear: '', // [confirm]
      directPhysicianAccess: true,
      careCoordinator: '', // [confirm]
      physicalTherapyIntegration: true,
      homeVisits: false,
      alaCarteDiscount: '10%', // [confirm]
    },
  },
  {
    id: 'life-team',
    name: 'Life Team',
    price: '$11,000',
    priceType: 'per year',
    isRecommended: true, // [confirm with client]
    shortDescription: 'Full team-based care with Paradigm as your primary medical home. Longevity medicine, primary care, and care coordination included under one practice.',
    cardDescription: 'Full team-based care with Paradigm as your primary medical home. Longevity medicine, primary care, and care coordination included under one practice.',
    features: {
      intakeAssessment: true,
      hamPlan: true,
      annualHamReview: true,
      primaryCare: true,
      physicianVisitsPerYear: '', // [confirm]
      directPhysicianAccess: true,
      careCoordinator: true,
      physicalTherapyIntegration: true,
      homeVisits: false,
      alaCarteDiscount: '20%', // [confirm]
    },
  },
  {
    id: 'life-navigator',
    name: 'Life Navigator',
    price: '$25,000',
    priceType: 'per year',
    shortDescription: 'White-glove access. Home visits. Maximum physician availability. Paradigm\'s most complete care relationship.',
    cardDescription: 'White-glove access. Home visits. Maximum physician availability. Paradigm\'s most complete care relationship.',
    features: {
      intakeAssessment: true,
      hamPlan: true,
      annualHamReview: true,
      primaryCare: true,
      physicianVisitsPerYear: '', // [confirm]
      directPhysicianAccess: true,
      careCoordinator: true,
      physicalTherapyIntegration: true,
      homeVisits: true,
      alaCarteDiscount: '20%', // [confirm]
    },
  },
];
