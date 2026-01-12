export enum LayerType {
  DB = 'DB Layer',
  ORM = 'ORM Layer',
  CONTRACT = 'Contract Layer',
  SERVICE = 'Service Layer',
  CONTROLLER = 'Controller Layer',
  HOOKS = 'API Hooks Layer'
}

export interface SSOTLayerConfig {
  id: string;
  name: string;
  type: LayerType;
  color: string;
  index: number;
  description: string;
}

export interface SystemFunction {
  id: string;
  name: string;
  linesOfCode: number;
  dependencies: string[]; // IDs of downstream functions (or upstream, depending on view)
}

export interface SystemFile {
  id: string;
  name: string;
  layerId: string;
  entity: string; // e.g., 'User', 'Order'
  functions: SystemFunction[];
}

export enum ViewMode {
  STRUCTURE = 'VIEW_1', // Vertical Stack
  FLOW = 'VIEW_2'       // Horizontal Stream (Poker Spread)
}

export interface AppState {
  viewMode: ViewMode;
  searchQuery: string;
  focusedLayerIndex: number;
  selectedFileId: string | null;
  selectedFunctionId: string | null;
  hoveredFileId: string | null;
}

export interface AppContextType {
  state: AppState;
  dispatch: (action: Action) => void;
}

export type Action =
  | { type: 'SET_VIEW_MODE'; payload: ViewMode }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_FOCUSED_LAYER'; payload: number } // 0 to 5
  | { type: 'SELECT_FILE'; payload: string | null }
  | { type: 'SELECT_FUNCTION'; payload: string | null }
  | { type: 'HOVER_FILE'; payload: string | null }
  | { type: 'DELTA_LAYER_FOCUS'; payload: number }; // +1 or -1
