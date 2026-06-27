/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface QuestionnaireState {
  ppHeating: number;       // Heating food in Polypropylene (0-10)
  hotLiquids: number;      // Chai or liquids in thin plastic bags/cups (0-10)
  trashBurning: number;     // Exposure to open waste/plastic burning (0-10)
  plasticStorage: number;   // Food stored in degrading plastic or cheap cans (0-10)
  sunBottles: number;      // Water in sun-exposed PET or plastic tanks (0-10)
  syntheticFibers: number;  // Polyester textiles, fleece and synthetic carpet exposure (0-10)
  packagedFoodIngestion: number; // Consuming food/table-salt sourced in plastic pouches (0-10)
}

export type ExposureMode = 'global' | 'panjgur';

export interface OrganRisk {
  id: string;
  name: string;
  exposurePath: string;
  mechanism: string;
  risks: string[];
  reference: string;
  coordinates: { x: number; y: number }; // Relative SVG positions for glowing markers
}

export interface MitigationAlternative {
  id: string;
  title: string;
  dangerTarget: string;
  safeAlternative: string;
  description: string;
  costRating: '$' | '$$' | '$$$';
  localAvailability: string;
}
