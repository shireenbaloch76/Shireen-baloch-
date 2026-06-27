/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { OrganRisk, MitigationAlternative, QuestionnaireState } from './types';

export const PANJGUR_METRICS: QuestionnaireState = {
  ppHeating: 8,       // Hot food wrapped in plastic or heated (very common in local markets)
  hotLiquids: 10,     // Dhabas pouring boiling chai into thin polyethylene carry bags
  trashBurning: 10,   // Continuous open-air waste burning of heavy plastic due to 0 municipal landfilling
  plasticStorage: 7,  // Storage of fatty oils and dates in generic non-food grade plastic canistars
  sunBottles: 9,      // Water stored in white/colored plastic drums and PET carrier bottles backing in 45°C+ sun
  syntheticFibers: 7,  // Reliance on low-cost polyester clothing, blankets and synthetic floor mats yielding indoor dust
  packagedFoodIngestion: 6 // Microplastic-contaminated dry ingredients or salt stored in brittle local plastic pouches
};

export const GLOBAL_DEFAULT_METRICS: QuestionnaireState = {
  ppHeating: 0,
  hotLiquids: 0,
  trashBurning: 0,
  plasticStorage: 0,
  sunBottles: 0,
  syntheticFibers: 0,
  packagedFoodIngestion: 0
};

export const ORGAN_RISKS: OrganRisk[] = [
  {
    id: 'brain',
    name: 'Brain & Nervous System',
    exposurePath: 'Systemic translocation via circulation; olfactory nerve direct pathway (inhalation).',
    mechanism: 'Ultra-fine nanoplastics (<100nm) cross the blood-brain barrier (BBB), activating microglial immune responses and triggering localized oxidative stress.',
    risks: [
      'Microglial activation and chronic neuroinflammation.',
      'Aggregation of alpha-synuclein, representing elevated risks of neurodegenerative diseases.',
      'Disruption of neurotransmitter pathways, causing minor signal delays and behavioral modifications.'
    ],
    reference: 'Nature Nanotechnology / Journal of Neuroinflammation (2024)',
    coordinates: { x: 100, y: 40 }
  },
  {
    id: 'lungs',
    name: 'Pulmonary System (Lungs)',
    exposurePath: 'Inhalation of airborne MNPs, synthetic nylon fibers, and soot from burnt domestic waste.',
    mechanism: 'Ingested fibers escape bronchial ciliated clearance, lodging deep within alveolar sacs, resisting biological digestion and causing localized cytotoxic damage.',
    risks: [
      'Alveolar tissue inflammation and granuloma formation.',
      'Progressive pulmonary fibrosis and restricted lung elasticity under continuous exposure.',
      'Escalated respiratory symptoms similar to occupational asthma and chronic bronchitis.'
    ],
    reference: 'The Lancet Planetary Health (2023)',
    coordinates: { x: 100, y: 110 }
  },
  {
    id: 'heart',
    name: 'Cardiovascular System',
    exposurePath: 'Translocation from alveolar blood vessels or gut epithelium direct into capillaries.',
    mechanism: 'Polystyrene and polyethylene nanoparticles interact with vascular endothelium, forming protein-plastic coronas that prompt plaque formation and microvascular tension.',
    risks: [
      'Endothelial dysfunction and accelerated arterial plaque build-up.',
      'Elevated risk of ischemic myocardial stroke or coronary occlusion.',
      'Localized cardiac cell oxidative stress and micro-capillary clogging.'
    ],
    reference: 'New England Journal of Medicine (NEJM, 2024 Study on Carotid Plaque Plastic)',
    coordinates: { x: 108, y: 122 }
  },
  {
    id: 'liver',
    name: 'Hepatic & Metabolic Center (Liver)',
    exposurePath: 'Intestinal lymphatic translocation followed by accumulation inside hepatic parenchyma.',
    mechanism: 'Hepatocytes filter system-wide particulates, causing nano-plastics to sequester in Kupffer cells, disrupting lipid metabolism and enzymes synthesis.',
    risks: [
      'Severe hepatotoxicity and abnormal rise in liver enzyme profiles (AST/ALT).',
      'Hepatocellular fat deposition, accelerating non-alcoholic fatty liver disease (NAFLD).',
      'Disturbance of overall metabolic energy balance and glycogen synthesis.'
    ],
    reference: 'Environmental Science & Technology (2024)',
    coordinates: { x: 88, y: 155 }
  },
  {
    id: 'gut',
    name: 'Gastrointestinal System (Gut)',
    exposurePath: 'Direct ingestion via leached boiling tea, heated containers, and contaminated water.',
    mechanism: 'Macro-plastics break down in gastric acid; resulting sub-micron plastics physically scratch and degrade the mucus bilayer, altering the microbial flora.',
    risks: [
      'Gut microbiome dysbiosis, reducing beneficial Short-Chain Fatty Acid (SCFA) producers.',
      'Loss of gut tight-junction integrity leading to "leaky gut" syndrome.',
      'Chronic bowel mucosal inflammation, fueling symptoms of IBD and severe gas/cramps.'
    ],
    reference: 'Gastroenterology / Particle and Fibre Toxicology (2023)',
    coordinates: { x: 100, y: 180 }
  },
  {
    id: 'kidneys',
    name: 'Renal / Filtration System (Kidneys)',
    exposurePath: 'Excretion and filtration of systemic micro-particulates under 150nm in sizing.',
    mechanism: 'Accumulation in renal tubules and glomerular networks due to physical blocking, straining nephrons and prompting high-density cytokine release.',
    risks: [
      'Enhanced glomerular congestion and decreased urine filtration clearance.',
      'Nephron tube necrosis and accumulation-induced chronic kidney disease (CKD) risk.',
      'Elevated localized uric and oxidative stress in standard blood cleansing loops.'
    ],
    reference: 'Toxicological Sciences (2024)',
    coordinates: { x: 112, y: 195 }
  },
  {
    id: 'reproductives',
    name: 'Reproductive Matrix (Endocrine)',
    exposurePath: 'Circulatory breach of specialized biological barriers (Placenta/Testes).',
    mechanism: 'Particulates migrate past sertoli-cell barriers or placental deciduas, releasing endocrine-disrupting chemicals (EDCs) like phthalates and BPA directly into developing tissue.',
    risks: [
      'Disruption of fetal cord oxygen and nutrition flow, linked to low birth weight.',
      'Sperm count reductions and cellular degradation of testicular seminiferous tubules.',
      'System-wide hormonal imitation, leading to thyroid and reproductive receptor defects.'
    ],
    reference: 'Environment International / Human Reproduction (2024)',
    coordinates: { x: 100, y: 245 }
  }
];

export const MITIGATION_ALTERNATIVES: MitigationAlternative[] = [
  {
    id: 'food_wrap',
    title: 'Hot Bread & Roti Protection',
    dangerTarget: 'Thin single-use colored plastic bags / nylon wraps.',
    safeAlternative: 'Breathable unbleached cotton cloths or traditional beeswax fabric wraps.',
    description: 'Fresh hot Nan features a high surface area and extreme temperature. Wrapping it in cheap blue/black plastic bags induces immediate localized thermal melting, sweating plasticizers onto the food skin.',
    costRating: '$',
    localAvailability: 'High (Cloth sheets are locally resourced and easily washed/reused).'
  },
  {
    id: 'hot_tea',
    title: 'Local Dhaba Tea & Chai Transit',
    dangerTarget: 'Pouring boiling tea into thin hanging polyethylene bags.',
    safeAlternative: 'Stainless steel double-walled kettles or thermal glass flasks.',
    description: 'Boiling milk-tea contains hot fats which act as an organic solvent, aggressively dissolving stabilizers in polyethylene within seconds of pouring.',
    costRating: '$$',
    localAvailability: 'Medium (Steel jugs are a single-purchase lifetime asset found in every bazaar).'
  },
  {
    id: 'waste_management',
    title: 'Plastic Waste and Rubbish Disposal',
    dangerTarget: 'Open-air heap burning directly outside houses.',
    safeAlternative: 'Community-led earth trench burial (as a temporary measure) or localized clay incinerator kilns.',
    description: 'In rural districts like Panjgur without municipal trucks, open-heap burning is common. Creating simple communal pit reserves away from residential units or using enclosed fuel-efficient clay stoves mitigates continuous dark chemical smoke drafts.',
    costRating: '$',
    localAvailability: 'High (Requires zero-budget community organization and simple digging tools).'
  },
  {
    id: 'water_containers',
    title: 'Solar Water Storage & Heat Shielding',
    dangerTarget: 'Recycled PET bottles or thin blue PVC drums left baking in 45°C sun.',
    safeAlternative: 'Traditional baked clay amphoras (Matkas) or food-grade high-density galvanized tanks under mud-thatch shades.',
    description: 'Extreme heat accelerates polymer degradation. Baked earth Matkas not only filter heavy dust naturally, but also drop water temperature by 5-10°C through evaporation with zero plastic contact.',
    costRating: '$',
    localAvailability: 'High (Earthen clay pots (Matkas) are beautifully crafted locally across Balochistan).'
  },
  {
    id: 'tableware',
    title: 'Hot Meals Serving Utensils',
    dangerTarget: 'Melamine or low-quality plastic plates and recycled plastic cups.',
    safeAlternative: 'Polished local brass plates, copper-plated bowls, or classic ceramic pottery.',
    description: 'Scraping hot curries using metal forks on cheap plastic tableware shavings generates millions of sub-micron particles per meal.',
    costRating: '$$',
    localAvailability: 'High (Traditional ceramic and metal cookware have deep historical cultural roots).'
  },
  {
    id: 'synthetic_fibers',
    title: 'Synthetic Floor Mats & Fletcher Inhalation',
    dangerTarget: 'Low-cost pure polyester blankets, nylon garments, and synthetic acrylic carpets.',
    safeAlternative: 'Traditional local woven wool rugs (Galeems), cotton sheets, and woolen handlooms.',
    description: 'Fleece and polyester materials shed microscopic plastic dust during friction. Frequently vacuuming, choosing cotton/wool fibers, and outdoor ventilation reduces high static airborne MNP concentrations in sitting rooms.',
    costRating: '$$',
    localAvailability: 'High (Balochistan is famous for high-grade sheep wool weaving and hand-knotted Galeems).'
  },
  {
    id: 'packaged_food',
    title: 'Plasticized Seasonings & Dry Food Storage',
    dangerTarget: 'Brittle low-density plastic storage bags and heat-sealed salt sachets.',
    safeAlternative: 'Natural unrefined mountain rock salt stored in dried gourds, jute packs, or direct glass jars.',
    description: 'Fine ingredients stored in degrading thin packages rub against polymer interiors causing immediate static cohesion. Sourcing loose rock salt and shifting to breathable glass/jute structures preserves food freshness with zero polymer residue.',
    costRating: '$',
    localAvailability: 'High (Organic rock salt deposits and dried gourd decanters are highly accessible locally).'
  }
];
