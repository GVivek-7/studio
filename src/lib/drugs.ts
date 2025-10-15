export type DrugAlternative = {
  name: string;
  price: number;
  availability: 'high' | 'medium' | 'low';
};

export type Drug = {
  name: string;
  generic_name: string;
  category: string;
  shortage_risk: number;
  risk_factors: string[];
  alternatives: DrugAlternative[];
  average_price: number;
};

export const drugs: Drug[] = [
  {
    name: 'Paracetamol 500mg',
    generic_name: 'Acetaminophen',
    category: 'Pain Relief',
    shortage_risk: 0.35,
    risk_factors: ['seasonal_demand'],
    alternatives: [
      { name: 'Ibuprofen 400mg', price: 40, availability: 'high' },
      { name: 'Aspirin 300mg', price: 20, availability: 'high' },
    ],
    average_price: 30,
  },
  {
    name: 'Amoxicillin 500mg',
    generic_name: 'Amoxicillin',
    category: 'Antibiotic',
    shortage_risk: 0.78,
    risk_factors: ['single_manufacturer', 'supply_chain_issues', 'high_demand'],
    alternatives: [
      { name: 'Azithromycin 500mg', price: 180, availability: 'medium' },
      { name: 'Cephalexin 500mg', price: 120, availability: 'high' },
    ],
    average_price: 75,
  },
  {
    name: 'Metformin 500mg',
    generic_name: 'Metformin',
    category: 'Diabetes',
    shortage_risk: 0.42,
    risk_factors: ['increased_global_demand'],
    alternatives: [
      { name: 'Gliclazide 80mg', price: 90, availability: 'high' },
      { name: 'Sitagliptin 100mg', price: 250, availability: 'medium' },
    ],
    average_price: 50,
  },
  {
    name: 'Azithromycin 500mg',
    generic_name: 'Azithromycin',
    category: 'Antibiotic',
    shortage_risk: 0.72,
    risk_factors: ['raw_material_scarcity', 'geopolitical_issues'],
    alternatives: [
      { name: 'Clarithromycin 500mg', price: 220, availability: 'medium' },
      { name: 'Doxycycline 100mg', price: 150, availability: 'high' },
    ],
    average_price: 180,
  },
  {
    name: 'Amlodipine 5mg',
    generic_name: 'Amlodipine',
    category: 'Hypertension',
    shortage_risk: 0.30,
    risk_factors: ['multiple_suppliers'],
    alternatives: [
      { name: 'Lisinopril 10mg', price: 45, availability: 'high' },
      { name: 'Losartan 50mg', price: 60, availability: 'high' },
    ],
    average_price: 40,
  },
  {
    name: 'Ibuprofen 400mg',
    generic_name: 'Ibuprofen',
    category: 'Pain Relief',
    shortage_risk: 0.25,
    risk_factors: ['stable_supply', 'wide_availability'],
    alternatives: [
      { name: 'Paracetamol 500mg', price: 30, availability: 'high' },
      { name: 'Naproxen 250mg', price: 55, availability: 'high' },
    ],
    average_price: 40,
  },
  {
    name: 'Lisinopril 10mg',
    generic_name: 'Lisinopril',
    category: 'Hypertension',
    shortage_risk: 0.38,
    risk_factors: ['generic_competition'],
    alternatives: [
      { name: 'Amlodipine 5mg', price: 40, availability: 'high' },
      { name: 'Ramipril 5mg', price: 50, availability: 'high' },
    ],
    average_price: 45,
  },
  {
    name: 'Atorvastatin 20mg',
    generic_name: 'Atorvastatin',
    category: 'Cholesterol',
    shortage_risk: 0.55,
    risk_factors: ['patent_expiration_effects', 'high_demand'],
    alternatives: [
      { name: 'Rosuvastatin 10mg', price: 100, availability: 'medium' },
      { name: 'Simvastatin 20mg', price: 80, availability: 'high' },
    ],
    average_price: 90,
  },
  {
    name: 'Salbutamol Inhaler',
    generic_name: 'Albuterol',
    category: 'Asthma',
    shortage_risk: 0.65,
    risk_factors: ['manufacturing_delays', 'high_seasonal_demand'],
    alternatives: [
      { name: 'Levalbuterol Inhaler', price: 400, availability: 'low' },
      { name: 'Ipratropium Bromide Inhaler', price: 350, availability: 'medium' },
    ],
    average_price: 250,
  },
  {
    name: 'Omeprazole 20mg',
    generic_name: 'Omeprazole',
    category: 'Acid Reflux',
    shortage_risk: 0.20,
    risk_factors: ['multiple_generic_versions', 'stable_demand'],
    alternatives: [
      { name: 'Pantoprazole 40mg', price: 70, availability: 'high' },
      { name: 'Ranitidine 150mg', price: 50, availability: 'medium' },
    ],
    average_price: 60,
  },
];
