import React, { FC, useMemo, useState } from "react";
import { Search, Check, ChevronDown, ChevronUp, Filter } from "lucide-react";

type GraphFiltersProps = {
  sensors: string[];
  models: string[];
  selectedSensors: string[];
  selectedModels: string[];
  onSensorsChange: (values: string[]) => void;
  onModelsChange: (values: string[]) => void;
};

const GraphFilters: FC<GraphFiltersProps> = ({
  sensors = [],
  models = [],
  selectedSensors = [],
  selectedModels = [],
  onSensorsChange,
  onModelsChange,
}) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(true);

  // Filtragem baseada na busca
  const filteredSensors = useMemo(() => 
    sensors.filter(s => s.toLowerCase().includes(query.toLowerCase())), 
  [sensors, query]);

  const filteredModels = useMemo(() => 
    models.filter(m => m.toLowerCase().includes(query.toLowerCase())), 
  [models, query]);

  // Lógicas de seleção
  const toggleSensor = (sensor: string) => {
    const newSelection = selectedSensors.includes(sensor)
      ? selectedSensors.filter(s => s !== sensor)
      : [...selectedSensors, sensor];
    onSensorsChange(newSelection);
  };

  const toggleModel = (model: string) => {
    const newSelection = selectedModels.includes(model)
      ? selectedModels.filter(m => m !== model)
      : [...selectedModels, model];
    onModelsChange(newSelection);
  };

  const clearAll = () => {
    onSensorsChange([]);
    onModelsChange([]);
  };

  const selectAll = () => {
    onSensorsChange([...sensors]);
    onModelsChange([...models]);
  };

  const totalSelected = selectedSensors.length + selectedModels.length;

  return (
    <div className="w-[600px] bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col transition-all text-gray-800">
      {/* Header Estilizado */}
      <div 
        className="px-5 py-4 from-gray-50 to-white border-b flex items-center justify-between cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
            <Filter size={18} />
          </div>
          <div>
            <h3 className="font-bold text-sm leading-none">Filtros do Grafo</h3>
            <p className="text-[11px] text-gray-400 mt-1">{totalSelected} selecionados</p>
          </div>
        </div>
        {isOpen ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
      </div>

      {isOpen && (
        <>
          {/* Campo de Busca */}
          <div className="p-4 relative">
            <Search size={16} className="absolute left-7 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Pesquisar sensores ou modelos..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
            />
          </div>

          {/* Botões de Ação Rápida */}
          <div className="px-4 pb-3 flex gap-2">
            <button 
              onClick={selectAll}
              className="flex-1 text-[11px] font-bold uppercase tracking-wider text-blue-600 hover:bg-blue-50 py-2 rounded-lg transition-colors border border-blue-100"
            >
              Todos
            </button>
            <button 
              onClick={clearAll}
              className="flex-1 text-[11px] font-bold uppercase tracking-wider text-gray-500 hover:bg-gray-50 py-2 rounded-lg transition-colors border border-gray-100"
            >
              Limpar
            </button>
          </div>

          {/* Área de Listagem com Scroll */}
          <div className="max-h-80 overflow-y-auto px-2 pb-4 space-y-4 custom-scrollbar">
            
            {/* Seção de Sensores */}
            {filteredSensors.length > 0 && (
              <div>
                <div className="px-3 py-1 text-[10px] font-black text-blue-500 uppercase tracking-[0.15em] mb-1">Sensores</div>
                {filteredSensors.map(sensor => (
                  <FilterRow 
                    key={sensor} 
                    label={sensor} 
                    isSelected={selectedSensors.includes(sensor)} 
                    onToggle={() => toggleSensor(sensor)}
                    colorClass="bg-blue-500"
                  />
                ))}
              </div>
            )}

            {/* Seção de Modelos */}
            {filteredModels.length > 0 && (
              <div>
                <div className="px-3 py-1 text-[10px] font-black text-green-500 uppercase tracking-[0.15em] mb-1">Modelos</div>
                {filteredModels.map(model => (
                  <FilterRow 
                    key={model} 
                    label={model} 
                    isSelected={selectedModels.includes(model)} 
                    onToggle={() => toggleModel(model)}
                    colorClass="bg-green-500"
                  />
                ))}
              </div>
            )}

            {filteredSensors.length === 0 && filteredModels.length === 0 && (
              <div className="py-10 text-center">
                <p className="text-gray-400 text-sm">Nada encontrado...</p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

// Sub-componente para cada linha de item
const FilterRow: FC<{ label: string; isSelected: boolean; onToggle: () => void; colorClass: string }> = ({ 
  label, isSelected, onToggle, colorClass 
}) => (
  <div
    onClick={onToggle}
    className={`
      group flex items-center gap-3 px-3 py-2.5 mx-1 rounded-xl cursor-pointer transition-all mb-1
      ${isSelected ? "bg-blue-50/50 shadow-sm" : "hover:bg-gray-50"}
    `}
  >
    {/* Checkbox */}
    <div className={`
      w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all
      ${isSelected ? "bg-blue-600 border-blue-600" : "bg-white border-gray-200 group-hover:border-blue-400"}
    `}>
      {isSelected && <Check size={14} className="text-white stroke-[3px]" />}
    </div>

    {/* Bullet de Tipo */}
    <div className={`w-1.5 h-1.5 rounded-full ${colorClass}`} />

    <span className={`text-sm font-semibold truncate flex-1 ${isSelected ? "text-blue-900" : "text-gray-600"}`}>
      {label}
    </span>
  </div>
);

export default GraphFilters;