import React, { useContext } from 'react';
import { AppContext } from '../App';
import { ViewMode, LayerType } from '../types';
import { LAYERS, SYSTEM_FILES } from '../constants';

export const HUD: React.FC = () => {
  const { state, dispatch } = useContext(AppContext);

  const currentLayer = LAYERS[state.focusedLayerIndex];
  const selectedFile = SYSTEM_FILES.find(f => f.id === state.selectedFileId);
  const selectedFunction = selectedFile?.functions.find(f => f.id === state.selectedFunctionId);

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6">
      
      {/* Top Bar */}
      <div className="flex justify-between items-start pointer-events-auto">
        {/* Search */}
        <div className="flex flex-col gap-2">
            <div className="bg-black/50 backdrop-blur-md border border-white/20 p-2 rounded-lg flex items-center gap-2 w-80 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input 
                type="text" 
                className="bg-transparent text-white outline-none w-full placeholder-gray-500 font-mono text-sm"
                placeholder="Search Entity (e.g. User, Order)..."
                value={state.searchQuery}
                onChange={(e) => dispatch({ type: 'SET_SEARCH_QUERY', payload: e.target.value })}
            />
            </div>
            {state.searchQuery && (
                <div className="text-xs text-green-400 font-mono">
                    FILTER ACTIVE: Showing {state.searchQuery} relations
                </div>
            )}
        </div>

        {/* View Toggle */}
        <div className="flex bg-black/50 backdrop-blur-md border border-white/20 rounded-lg p-1">
          <button 
            onClick={() => dispatch({ type: 'SET_VIEW_MODE', payload: ViewMode.STRUCTURE })}
            className={`p-2 rounded transition-all ${state.viewMode === ViewMode.STRUCTURE ? 'bg-white/20 text-white shadow-[0_0_10px_rgba(255,255,255,0.2)]' : 'text-gray-400 hover:text-white'}`}
            title="Structural View (Vertical)"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
          <button 
            onClick={() => dispatch({ type: 'SET_VIEW_MODE', payload: ViewMode.FLOW })}
            className={`p-2 rounded transition-all ${state.viewMode === ViewMode.FLOW ? 'bg-white/20 text-white shadow-[0_0_10px_rgba(255,255,255,0.2)]' : 'text-gray-400 hover:text-white'}`}
            title="Stream View (Horizontal)"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>
          </button>
        </div>
      </div>

      {/* Center overlay for Context */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 ml-6 space-y-4">
        {LAYERS.map((layer, idx) => (
             <div 
                key={layer.id}
                className={`flex items-center gap-2 transition-all duration-300 ${state.focusedLayerIndex === idx ? 'opacity-100 translate-x-4' : 'opacity-30'}`}
             >
                 <div className="w-1 h-12 rounded-full" style={{ backgroundColor: layer.color }}></div>
                 <div className="text-sm font-bold tracking-wider" style={{ color: layer.color }}>
                    {layer.name.toUpperCase()}
                 </div>
             </div>
        ))}
      </div>

      {/* Bottom Status Bar */}
      <div className="bg-black/80 backdrop-blur-md border-t border-white/10 -mx-6 -mb-6 p-4 flex items-center gap-4 text-sm font-mono pointer-events-auto">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-gray-400">
           <span className="flex items-center gap-2">
             <span className="w-2 h-2 rounded-full" style={{ backgroundColor: currentLayer?.color }}></span>
             <span className="text-white">{currentLayer?.name}</span>
           </span>
           
           {selectedFile && (
             <>
                <span>/</span>
                <span className="text-white font-bold">{selectedFile.name}</span>
             </>
           )}

           {selectedFunction && (
             <>
                <span>/</span>
                <span className="text-yellow-400">{selectedFunction.name}()</span>
             </>
           )}
        </div>

        <div className="flex-1"></div>

        {/* Controls Hint */}
        <div className="flex gap-4 text-xs text-gray-500">
           <div className="flex items-center gap-1">
             <kbd className="bg-white/10 px-1 rounded">CTRL</kbd> + <kbd className="bg-white/10 px-1 rounded">SCROLL</kbd> Change Layer
           </div>
           <div className="flex items-center gap-1">
             <kbd className="bg-white/10 px-1 rounded">CLICK</kbd> Select File
           </div>
           <div className="flex items-center gap-1">
             <kbd className="bg-white/10 px-1 rounded">DOUBLE CLICK</kbd> Open Code
           </div>
        </div>

      </div>
      
      {/* Function Details Sidebar (if function selected) */}
      {selectedFunction && (
        <div className="absolute right-6 top-20 bottom-24 w-80 bg-black/80 backdrop-blur-xl border border-white/10 rounded-xl p-4 overflow-y-auto pointer-events-auto shadow-2xl transform transition-transform animate-in slide-in-from-right">
             <h3 className="text-lg font-bold text-yellow-400 mb-1">{selectedFunction.name}</h3>
             <div className="text-xs text-gray-400 mb-4">{selectedFile?.name}</div>
             
             <div className="space-y-4">
                <div className="p-3 bg-white/5 rounded border border-white/5">
                    <div className="text-xs uppercase tracking-widest text-gray-500 mb-2">Metrics</div>
                    <div className="flex justify-between text-sm">
                        <span>Lines of Code</span>
                        <span className="text-white">{selectedFunction.linesOfCode}</span>
                    </div>
                </div>

                <div className="p-3 bg-white/5 rounded border border-white/5">
                    <div className="text-xs uppercase tracking-widest text-gray-500 mb-2">Dependencies (Downstream)</div>
                    {/* Mock Dependencies */}
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                            <span>user.orm.ts / findOne</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                            <span>date.util.ts / parseISO</span>
                        </div>
                    </div>
                </div>

                <button 
                  className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded text-sm font-semibold transition-colors"
                  onClick={() => alert(`Opening ${selectedFunction.name} in VS Code...`)}
                >
                    Open in Editor
                </button>
             </div>
        </div>
      )}

    </div>
  );
};
