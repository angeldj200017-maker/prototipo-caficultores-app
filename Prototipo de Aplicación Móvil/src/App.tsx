import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Dashboard } from './components/Dashboard';
import { MarketIntelligence } from './components/MarketIntelligence';
import { TechnicalAssistance } from './components/TechnicalAssistance';
import { ProfitCalculator } from './components/ProfitCalculator';
import { Coffee, TrendingUp, BookOpen, Calculator } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-amber-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-700 to-green-600 text-white p-4 shadow-lg sticky top-0 z-10">
        <div className="max-w-md mx-auto flex items-center gap-3">
          <Coffee className="w-8 h-8" />
          <div>
            <h1 className="text-xl">CaféPro</h1>
            <p className="text-xs text-green-100">Inteligencia para Caficultores</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto pb-20">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsContent value="dashboard" className="mt-0">
            <Dashboard />
          </TabsContent>
          
          <TabsContent value="market" className="mt-0">
            <MarketIntelligence />
          </TabsContent>
          
          <TabsContent value="assistance" className="mt-0">
            <TechnicalAssistance />
          </TabsContent>
          
          <TabsContent value="calculator" className="mt-0">
            <ProfitCalculator />
          </TabsContent>

          {/* Bottom Navigation */}
          <TabsList className="fixed bottom-0 left-0 right-0 h-16 w-full rounded-none bg-white border-t grid grid-cols-4">
            <TabsTrigger value="dashboard" className="flex flex-col gap-1 data-[state=active]:text-green-600">
              <Coffee className="w-5 h-5" />
              <span className="text-xs">Inicio</span>
            </TabsTrigger>
            <TabsTrigger value="market" className="flex flex-col gap-1 data-[state=active]:text-green-600">
              <TrendingUp className="w-5 h-5" />
              <span className="text-xs">Mercado</span>
            </TabsTrigger>
            <TabsTrigger value="assistance" className="flex flex-col gap-1 data-[state=active]:text-green-600">
              <BookOpen className="w-5 h-5" />
              <span className="text-xs">Asistencia</span>
            </TabsTrigger>
            <TabsTrigger value="calculator" className="flex flex-col gap-1 data-[state=active]:text-green-600">
              <Calculator className="w-5 h-5" />
              <span className="text-xs">Calcular</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </main>
    </div>
  );
}
