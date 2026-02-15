// import React, { FC, useMemo, useState } from "react";
// import { Search, Check, X, ChevronDown, ChevronUp } from "lucide-react";

// type FilterItem = {
//   id: string;
//   label: string;
//   type: "sensor" | "model";
// };

// type FilterSelectProps = {
//   items?: FilterItem[]; // Tornando opcional para segurança
//   selected?: string[]; // Tornando opcional para segurança
//   onChange: (selectedIds: string[]) => void;
//   placeholder?: string;
// };

// const FilterSelect: FC<FilterSelectProps> = ({
//   items = [], // Valor padrão vazio
//   selected = [], // Valor padrão vazio
//   onChange,
//   placeholder = "Filtrar nós...",
// }) => {
//   const [query, setQuery] = useState("");
//   const [isExpanded, setIsExpanded] = useState(true);

//   // Filtra itens pela busca com verificação de segurança
//   const filteredItems = useMemo(() => {
//     if (!Array.isArray(items)) return [];
//     return items.filter(item =>
//       item?.label?.toLowerCase().includes(query.toLowerCase())
//     );
//   }, [items, query]);

//   // Agrupa itens por tipo
//   const groupedItems = useMemo(() => {
//     return {
//       sensors: filteredItems.filter(i => i.type === "sensor"),
//       models: filteredItems.filter(i => i.type === "model"),
//     };
//   }, [filteredItems]);

//   const toggleItem = (id: string) => {
//     if (!id) return;
//     if (selected.includes(id)) {
//       onChange(selected.filter(s => s !== id));
//     } else {
//       onChange([...selected, id]);
//     }
//   };

//   const selectAll = () => {
//     if (!Array.isArray(items)) return;
//     onChange(items.map(i => i.id));
//   };
  
//   const clearAll = () => onChange([]);

//   return (
//     <div className="w-72 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden flex flex-col transition-all duration-300 ease-in-out">
//       {/* Header do Filtro */}
//       <div 
//         className="px-4 py-3 bg-gray-50 border-b flex items-center justify-between cursor-pointer hover:bg-gray-100"
//         onClick={() => setIsExpanded(!isExpanded)}
//       >
//         <div className="flex items-center gap-2">
//           <span className="font-semibold text-gray-700 text-sm">Filtros</span>
//           <span className="bg-blue-100 text-blue-600 text-xs px-2 py-0.5 rounded-full font-medium">
//             {selected?.length || 0}
//           </span>
//         </div>
//         {isExpanded ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
//       </div>

//       {isExpanded && (
//         <>
//           {/* Barra de Busca com Ícone */}
//           <div className="p-3 relative">
//             <Search size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" />
//             <input
//               type="text"
//               value={query}
//               onChange={e => setQuery(e.target.value)}
//               placeholder={placeholder}
//               className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
//             />
//           </div>

//           {/* Botões de Ação Rápida */}
//           <div className="px-3 pb-2 flex gap-2">
//             <button 
//               onClick={selectAll}
//               className="flex-1 text-[11px] font-semibold uppercase tracking-wider text-blue-600 hover:bg-blue-50 py-1 rounded transition-colors"
//             >
//               Todos
//             </button>
//             <button 
//               onClick={clearAll}
//               className="flex-1 text-[11px] font-semibold uppercase tracking-wider text-gray-500 hover:bg-gray-50 py-1 rounded transition-colors"
//             >
//               Limpar
//             </button>
//           </div>

//           {/* Lista de Itens Agrupados */}
//           <div className="max-h-64 overflow-y-auto custom-scrollbar p-1">
//             {/* Seção de Sensores */}
//             {groupedItems.sensors.length > 0 && (
//               <div className="mb-2">
//                 <div className="px-3 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Sensores</div>
//                 {groupedItems.sensors.map(item => (
//                   <ItemRow 
//                     key={item.id} 
//                     item={item} 
//                     isSelected={selected.includes(item.id)} 
//                     onToggle={toggleItem} 
//                   />
//                 ))}
//               </div>
//             )}

//             {/* Seção de Modelos */}
//             {groupedItems.models.length > 0 && (
//               <div className="mb-2">
//                 <div className="px-3 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Modelos</div>
//                 {groupedItems.models.map(item => (
//                   <ItemRow 
//                     key={item.id} 
//                     item={item} 
//                     isSelected={selected.includes(item.id)} 
//                     onToggle={toggleItem} 
//                   />
//                 ))}
//               </div>
//             )}

//             {filteredItems.length === 0 && (
//               <div className="p-4 text-center text-gray-400 text-sm italic">
//                 Nenhum resultado...
//               </div>
//             )}
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// // Sub-componente para a linha do item
// const ItemRow: FC<{ item: FilterItem; isSelected: boolean; onToggle: (id: string) => void }> = ({ item, isSelected, onToggle }) => (
//   <div
//     onClick={() => onToggle(item.id)}
//     className={`
//       group flex items-center gap-3 px-3 py-2 mx-1 rounded-lg cursor-pointer transition-all
//       ${isSelected ? "bg-blue-50 text-blue-700" : "hover:bg-gray-50 text-gray-600"}
//     `}
//   >
//     {/* Checkbox Customizado */}
//     <div className={`
//       w-4 h-4 rounded border flex items-center justify-center transition-all
//       ${isSelected ? "bg-blue-600 border-blue-600" : "bg-white border-gray-300 group-hover:border-blue-400"}
//     `}>
//       {isSelected && <Check size={12} className="text-white" />}
//     </div>

//     {/* Bullet de Cor */}
//     <span
//       className={`w-2 h-2 rounded-full ${item.type === "sensor" ? "bg-blue-500" : "bg-green-500"}`}
//     />

//     <span className="text-sm font-medium flex-1 truncate">{item.label}</span>
//   </div>
// );

// export default FilterSelect;