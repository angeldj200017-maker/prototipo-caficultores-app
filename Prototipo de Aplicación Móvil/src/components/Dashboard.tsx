import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { TrendingUp, TrendingDown, Cloud, Droplets, AlertTriangle, CheckCircle } from 'lucide-react';

export function Dashboard() {
  const alerts = [
    { type: 'warning', message: 'Precio del café en tendencia bajista esta semana', icon: TrendingDown },
    { type: 'success', message: 'Condiciones climáticas óptimas para cosecha', icon: CheckCircle },
  ];

  return (
    <div className="p-4 space-y-4">
      {/* Welcome Section */}
      <div className="bg-white rounded-lg p-4 shadow">
        <h2 className="text-green-700">¡Bienvenido, Juan!</h2>
        <p className="text-sm text-gray-600 mt-1">Finca "El Paraíso" - 2.5 hectáreas</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-600">Precio Actual</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-2xl text-green-700">$4.85</p>
                <p className="text-xs text-gray-500">USD/libra</p>
              </div>
              <div className="flex items-center text-red-500 text-sm">
                <TrendingDown className="w-4 h-4" />
                <span>2.3%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-600">Producción Estimada</CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <p className="text-2xl text-green-700">850</p>
              <p className="text-xs text-gray-500">kg este mes</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-600">Rentabilidad</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-2xl text-green-700">23%</p>
                <p className="text-xs text-gray-500">Margen</p>
              </div>
              <div className="flex items-center text-green-500 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>5%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-gray-600">Próxima Cosecha</CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <p className="text-2xl text-green-700">18</p>
              <p className="text-xs text-gray-500">días</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weather Info */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Clima Actual</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Cloud className="w-10 h-10 text-gray-400" />
              <div>
                <p className="text-2xl">22°C</p>
                <p className="text-xs text-gray-500">Parcialmente nublado</p>
              </div>
            </div>
            <div className="text-right space-y-1">
              <div className="flex items-center gap-2 text-sm">
                <Droplets className="w-4 h-4 text-blue-500" />
                <span>75% Humedad</span>
              </div>
              <div className="text-xs text-gray-500">
                Lluvia: 40% probabilidad
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alerts */}
      <div className="space-y-2">
        <h3 className="text-sm text-gray-700 px-1">Alertas y Recomendaciones</h3>
        {alerts.map((alert, index) => (
          <Alert key={index} className={alert.type === 'warning' ? 'border-amber-200 bg-amber-50' : 'border-green-200 bg-green-50'}>
            <alert.icon className={`w-4 h-4 ${alert.type === 'warning' ? 'text-amber-600' : 'text-green-600'}`} />
            <AlertDescription className="text-sm ml-2">
              {alert.message}
            </AlertDescription>
          </Alert>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Acciones Rápidas</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Badge variant="outline" className="cursor-pointer hover:bg-green-50">
            Registrar Cosecha
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-green-50">
            Ver Gastos
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-green-50">
            Contactar Experto
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-green-50">
            Buscar Compradores
          </Badge>
        </CardContent>
      </Card>
    </div>
  );
}
