import React, { useReducer, createContext } from 'react';
import { Scene3D } from './components/Scene3D';
import { HUD } from './components/HUD';
import { AppState, Action, ViewMode, AppContextType } from './types';
import { LAYERS } from './constants';

const initialState: AppState = {
  viewMode: ViewMode.STRUCTURE,
  searchQuery: '',
  focusedLayerIndex: 0,
  selectedFileId: null,
  selectedFunctionId: null,
  hoveredFileId: null,
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_VIEW_MODE':
      return { ...state, viewMode: action.payload };
    case 'SET_SEARCH_QUERY':
      return { 
        ...state, 
        searchQuery: action.payload,
        // Auto switch to Flow view on search for better waterfall visualization
        viewMode: action.payload ? ViewMode.FLOW : state.viewMode 
      };
    case 'SET_FOCUSED_LAYER':
      return { ...state, focusedLayerIndex: Math.max(0, Math.min(LAYERS.length - 1, action.payload)) };
    case 'DELTA_LAYER_FOCUS':
      return { 
          ...state, 
          focusedLayerIndex: Math.max(0, Math.min(LAYERS.length - 1, state.focusedLayerIndex + action.payload)) 
      };
    case 'SELECT_FILE':
      return { ...state, selectedFileId: action.payload, selectedFunctionId: null };
    case 'SELECT_FUNCTION':
      return { ...state, selectedFunctionId: action.payload };
    case 'HOVER_FILE':
      return { ...state, hoveredFileId: action.payload };
    default:
      return state;
  }
}

export const AppContext = createContext<AppContextType>({
  state: initialState,
  dispatch: () => null,
});

const App: React.FC = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      <div className="relative w-full h-full bg-black">
        {/* The 3D World */}
        <div className="absolute inset-0 z-0">
          <Scene3D />
        </div>
        
        {/* The UI Overlay */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          <HUD />
        </div>
      </div>
    </AppContext.Provider>
  );
};

export default App;
