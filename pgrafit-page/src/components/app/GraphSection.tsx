"use client";

import { useState } from "react";

import GraphUploader from "../graph/GraphUploader";
import GraphFilters from "@/components/ui/GraphFilters";
import Button from "@/components/ui/Button";

export default function Graph_Section() {
  // 🔹 Opções disponíveis (mock por enquanto)
  const availableSensors = ["ACC", "GYR", "MAG"];
  const availableModels = ["ANNModel","ANNModel2","sklearn_dt","sklearn_dt2","sklearn_rf","sklearn_rf2"];

  // 🔹 Estado dos filtros
  const [selectedSensors, setSelectedSensors] = useState<string[]>([]);
  const [selectedModels, setSelectedModels] = useState<string[]>([]);

  const handleGenerateGraph = () => {
    console.log("Sensores selecionados:", selectedSensors);
    console.log("Modelos selecionados:", selectedModels);

    // 🔮 Futuro:
    // chamar backend com filtros
    // receber JSON
    // atualizar grafo
  };

  return (
    <section className="flex flex-col gap-10">
      
      {/* Filtros + ação */}
      <div className=" flex flex-col items-center gap-6">
        <GraphFilters
          sensors={availableSensors}
          models={availableModels}
          selectedSensors={selectedSensors}
          selectedModels={selectedModels}
          onSensorsChange={setSelectedSensors}
          onModelsChange={setSelectedModels}
        />

        <Button onClick={handleGenerateGraph}>
          Gerar Grafo
        </Button>
      </div>

      {/* Grafo */}
      <GraphUploader />
    
    </section>
  );
}
