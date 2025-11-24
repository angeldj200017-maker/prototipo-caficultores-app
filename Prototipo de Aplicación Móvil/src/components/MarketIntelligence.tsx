import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Globe, MapPin, Calendar } from 'lucide-react';

const priceData = [
  { date: '14 Nov', price: 4.92 },
  { date: '15 Nov', price: 4.89 },
  { date: '16 Nov', price: 4.91 },
  { date: '17 Nov', price: 4.87 },
  { date: '18 Nov', price: 4.85 },
  { date: '19 Nov', price: 4.85 },
];

const localBuyers = [
  { name: 'Cooperativa Cafetalera Regional', price: 4.90, quality: 'Premium', distance: '5 km' },
  { name: 'Exportadora CaféMundo', price: 4.75, quality: 'Estándar', distance: '12 km' },
  { name: 'Tostadora Artesanal La Colina', price: 5.20, quality: 'Especialidad', distance: '8 km' },
];

export function MarketIntelligence() {
  return (
    <div className="p-4 space-y-4">
      {/* Current Price */}
      <Card className="bg-gradient-to-br from-green-600 to-green-700 text-white">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Precio Internacional</span>
            <Globe className="w-5 h-5" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div>
              <p className="text-4xl">$4.85</p>
              <p className="text-sm text-green-100">USD por libra</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Badge variant="secondary" className="bg-red-500/20 text-white border-red-400">
                ↓ 2.3% esta semana
              </Badge>
              <span className="text-green-100">ICO Arabica</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Price Chart */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Tendencia de Precios (7 días)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={priceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis domain={[4.8, 5.0]} tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ fontSize: 12 }}
                formatter={(value: number) => [`$${value}`, 'Precio']}
              />
              <Line 
                type="monotone" 
                dataKey="price" 
                stroke="#16a34a" 
                strokeWidth={2}
                dot={{ fill: '#16a34a', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Market Tabs */}
      <Tabs defaultValue="local" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="local">Compradores Locales</TabsTrigger>
          <TabsTrigger value="forecast">Pronóstico</TabsTrigger>
        </TabsList>

        <TabsContent value="local" className="space-y-3 mt-3">
          {localBuyers.map((buyer, index) => (
            <Card key={index}>
              <CardContent className="pt-4">
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm">{buyer.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {buyer.quality}
                        </Badge>
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {buyer.distance}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl text-green-700">${buyer.price}</p>
                      <p className="text-xs text-gray-500">USD/libra</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="forecast" className="space-y-3 mt-3">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Análisis de Tendencias
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5" />
                <div>
                  <p className="text-sm">Demanda estable en mercados asiáticos</p>
                  <p className="text-xs text-gray-600 mt-1">Pronóstico: Alza moderada en 2-3 semanas</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg">
                <div className="w-2 h-2 bg-amber-500 rounded-full mt-1.5" />
                <div>
                  <p className="text-sm">Producción brasileña afectada por clima</p>
                  <p className="text-xs text-gray-600 mt-1">Impacto: Posible incremento de precios</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5" />
                <div>
                  <p className="text-sm">Cafés de especialidad en auge</p>
                  <p className="text-xs text-gray-600 mt-1">Oportunidad: +15% precio para calidad premium</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-amber-50 to-orange-50">
            <CardContent className="pt-4">
              <div className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-amber-600 mt-0.5" />
                <div>
                  <p className="text-sm">Recomendación del Sistema</p>
                  <p className="text-xs text-gray-700 mt-2">
                    Considera retener el 30% de tu cosecha. Los modelos predictivos indican 
                    un incremento del 8-12% en precios durante las próximas 4 semanas.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
