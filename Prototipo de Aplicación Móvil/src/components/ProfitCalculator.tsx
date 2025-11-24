import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calculator, TrendingUp, DollarSign, AlertCircle } from 'lucide-react';
import { Separator } from './ui/separator';

export function ProfitCalculator() {
  const [production, setProduction] = useState('850');
  const [price, setPrice] = useState('4.85');
  const [costs, setCosts] = useState({
    labor: '500',
    fertilizer: '300',
    pesticides: '150',
    transport: '100',
    other: '200',
  });

  const calculateTotals = () => {
    const totalProduction = parseFloat(production) || 0;
    const pricePerKg = parseFloat(price) || 0;
    const totalCosts = Object.values(costs).reduce((sum, cost) => sum + (parseFloat(cost) || 0), 0);
    
    // Convertir kg a libras (1 kg = 2.20462 lb)
    const productionInPounds = totalProduction * 2.20462;
    const revenue = productionInPounds * pricePerKg;
    const profit = revenue - totalCosts;
    const profitMargin = revenue > 0 ? (profit / revenue) * 100 : 0;

    return {
      revenue: revenue.toFixed(2),
      totalCosts: totalCosts.toFixed(2),
      profit: profit.toFixed(2),
      profitMargin: profitMargin.toFixed(1),
    };
  };

  const totals = calculateTotals();

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg p-4 shadow">
        <div className="flex items-center gap-3">
          <Calculator className="w-8 h-8" />
          <div>
            <h2 className="text-xl">Calculadora de Rentabilidad</h2>
            <p className="text-xs text-green-100">Optimiza tus ganancias</p>
          </div>
        </div>
      </div>

      {/* Production Input */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Producción Estimada</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <Label htmlFor="production" className="text-sm">Kilogramos de café</Label>
            <Input
              id="production"
              type="number"
              value={production}
              onChange={(e) => setProduction(e.target.value)}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="price" className="text-sm">Precio por libra (USD)</Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="mt-1.5"
            />
          </div>
        </CardContent>
      </Card>

      {/* Costs Input */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Costos de Producción (USD)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <Label htmlFor="labor" className="text-sm">Mano de obra</Label>
            <Input
              id="labor"
              type="number"
              value={costs.labor}
              onChange={(e) => setCosts({ ...costs, labor: e.target.value })}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="fertilizer" className="text-sm">Fertilizantes</Label>
            <Input
              id="fertilizer"
              type="number"
              value={costs.fertilizer}
              onChange={(e) => setCosts({ ...costs, fertilizer: e.target.value })}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="pesticides" className="text-sm">Pesticidas y control</Label>
            <Input
              id="pesticides"
              type="number"
              value={costs.pesticides}
              onChange={(e) => setCosts({ ...costs, pesticides: e.target.value })}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="transport" className="text-sm">Transporte</Label>
            <Input
              id="transport"
              type="number"
              value={costs.transport}
              onChange={(e) => setCosts({ ...costs, transport: e.target.value })}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="other" className="text-sm">Otros gastos</Label>
            <Input
              id="other"
              type="number"
              value={costs.other}
              onChange={(e) => setCosts({ ...costs, other: e.target.value })}
              className="mt-1.5"
            />
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            Análisis de Rentabilidad
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-700">Ingresos totales</span>
              <span className="text-lg text-green-700">${totals.revenue}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-700">Costos totales</span>
              <span className="text-lg text-red-600">${totals.totalCosts}</span>
            </div>
            
            <Separator />
            
            <div className="flex justify-between items-center">
              <span className="text-sm">Ganancia neta</span>
              <span className={`text-2xl ${parseFloat(totals.profit) >= 0 ? 'text-green-700' : 'text-red-600'}`}>
                ${totals.profit}
              </span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm">Margen de rentabilidad</span>
              <Badge 
                className={`text-base ${
                  parseFloat(totals.profitMargin) >= 20 ? 'bg-green-500' : 
                  parseFloat(totals.profitMargin) >= 10 ? 'bg-amber-500' : 
                  'bg-red-500'
                }`}
              >
                {totals.profitMargin}%
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-4">
          <div className="flex items-start gap-3">
            <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <p className="text-sm">Recomendaciones para mejorar rentabilidad</p>
              <ul className="text-xs text-gray-700 mt-2 space-y-1 list-disc list-inside">
                <li>Busca certificación de café orgánico (+20% precio)</li>
                <li>Optimiza costos de fertilizantes con abono orgánico</li>
                <li>Considera venta directa a tostadoras (+15% precio)</li>
                <li>Mejora la calidad para acceder a mercado premium</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="flex gap-2">
        <Button variant="outline" className="flex-1">
          Guardar Cálculo
        </Button>
        <Button className="flex-1 bg-green-600 hover:bg-green-700">
          Compartir con Experto
        </Button>
      </div>
    </div>
  );
}
