import { LayerType, SSOTLayerConfig, SystemFile } from './types';

// --- Colors ---
export const COLORS = {
  DB: '#1A1A1A',        // Dark Titanium
  ORM: '#D2691E',       // Rust Orange
  CONTRACT: '#476930',  // Bronze/Green
  SERVICE: '#005F73',   // Deep Teal
  CONTROLLER: '#94D2BD',// Ice Blue
  HOOKS: '#EE9B00',     // Neon/Amber
  TEXT: '#FFFFFF',
  HIGHLIGHT: '#00FF00',
  SELECTED: '#FFFFFF',
};

// --- Layers Definition ---
export const LAYERS: SSOTLayerConfig[] = [
  { id: 'db', name: 'Database', type: LayerType.DB, color: COLORS.DB, index: 0, description: 'Single Source of Truth' },
  { id: 'orm', name: 'Object Relational', type: LayerType.ORM, color: COLORS.ORM, index: 1, description: 'Data Mapping' },
  { id: 'contract', name: 'Contracts', type: LayerType.CONTRACT, color: COLORS.CONTRACT, index: 2, description: 'DTOs & Interfaces' },
  { id: 'service', name: 'Service', type: LayerType.SERVICE, color: COLORS.SERVICE, index: 3, description: 'Business Logic' },
  { id: 'controller', name: 'Controller', type: LayerType.CONTROLLER, color: COLORS.CONTROLLER, index: 4, description: 'Request Handling' },
  { id: 'hooks', name: 'API Hooks', type: LayerType.HOOKS, color: COLORS.HOOKS, index: 5, description: 'Client Integration' },
];

// --- Mock Data Generator ---
const generateFunctions = (fileId: string, count: number, prefix: string) => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `${fileId}_fn_${i}`,
    name: `${prefix}_${i}`,
    linesOfCode: Math.floor(Math.random() * 50) + 10,
    dependencies: [] // Filled later if needed
  }));
};

const entities = ['User', 'Order', 'Product', 'Auth', 'Payment'];

export const SYSTEM_FILES: SystemFile[] = [];

entities.forEach(entity => {
  const entLower = entity.toLowerCase();
  
  // DB Layer
  SYSTEM_FILES.push({
    id: `${entLower}-table`,
    name: `${entLower}.table.ts`,
    layerId: 'db',
    entity,
    functions: generateFunctions(`${entLower}-table`, 2, `schema`)
  });

  // ORM Layer
  SYSTEM_FILES.push({
    id: `${entLower}-orm`,
    name: `${entLower}.orm.ts`,
    layerId: 'orm',
    entity,
    functions: generateFunctions(`${entLower}-orm`, 3, `repo`)
  });

  // Contract Layer
  SYSTEM_FILES.push({
    id: `${entLower}-dto`,
    name: `${entLower}.contract.ts`,
    layerId: 'contract',
    entity,
    functions: generateFunctions(`${entLower}-dto`, 2, `interface`)
  });

  // Service Layer
  SYSTEM_FILES.push({
    id: `${entLower}-service`,
    name: `${entLower}.service.ts`,
    layerId: 'service',
    entity,
    functions: generateFunctions(`${entLower}-service`, 5, `logic`)
  });

  // Controller Layer
  SYSTEM_FILES.push({
    id: `${entLower}-controller`,
    name: `${entLower}.controller.ts`,
    layerId: 'controller',
    entity,
    functions: generateFunctions(`${entLower}-controller`, 4, `handler`)
  });

  // Hooks Layer
  SYSTEM_FILES.push({
    id: `use-${entLower}`,
    name: `use-${entLower}.ts`,
    layerId: 'hooks',
    entity,
    functions: generateFunctions(`use-${entLower}`, 2, `hook`)
  });
});

// Common Utils (Visual Pillar in View 1)
SYSTEM_FILES.push({
  id: 'common-utils',
  name: 'date.util.ts',
  layerId: 'service', // Visually sits elsewhere but logically here for now
  entity: 'Common',
  functions: generateFunctions('common-utils', 10, 'util')
});
