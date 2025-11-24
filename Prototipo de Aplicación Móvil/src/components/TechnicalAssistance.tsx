import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { BookOpen, Video, MessageCircle, Leaf, Bug, Droplets, Award, Phone } from 'lucide-react';

const tips = [
  {
    category: 'Cultivo',
    icon: Leaf,
    title: 'Poda de Cafetos',
    description: 'Realiza poda de formación después de la cosecha principal para mejorar la producción del próximo año.',
    priority: 'high',
    date: 'Recomendado ahora',
  },
  {
    category: 'Plagas',
    icon: Bug,
    title: 'Control de Broca',
    description: 'Monitorea y aplica control biológico. La temporada actual presenta condiciones favorables para broca.',
    priority: 'urgent',
    date: 'Urgente',
  },
  {
    category: 'Riego',
    icon: Droplets,
    title: 'Gestión del Agua',
    description: 'Aprovecha las lluvias actuales. Reduce riego artificial para optimizar costos.',
    priority: 'medium',
    date: 'Esta semana',
  },
];

const courses = [
  {
    title: 'Mejorando la Calidad del Café',
    duration: '45 min',
    level: 'Intermedio',
    students: 234,
  },
  {
    title: 'Control Orgánico de Plagas',
    duration: '30 min',
    level: 'Básico',
    students: 456,
  },
  {
    title: 'Certificaciones de Café Sostenible',
    duration: '60 min',
    level: 'Avanzado',
    students: 189,
  },
];

const experts = [
  {
    name: 'Dr. Carlos Mendoza',
    specialty: 'Agrónomo Especialista',
    rating: 4.9,
    available: true,
  },
  {
    name: 'Ing. María Rodríguez',
    specialty: 'Control de Plagas',
    rating: 4.8,
    available: true,
  },
  {
    name: 'Lic. Pedro Santos',
    specialty: 'Mercados y Certificación',
    rating: 4.7,
    available: false,
  },
];

export function TechnicalAssistance() {
  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="bg-white rounded-lg p-4 shadow">
        <h2 className="text-green-700 flex items-center gap-2">
          <BookOpen className="w-5 h-5" />
          Asistencia Técnica
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          Consejos personalizados para tu finca
        </p>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="tips" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="tips">Consejos</TabsTrigger>
          <TabsTrigger value="learn">Aprender</TabsTrigger>
          <TabsTrigger value="experts">Expertos</TabsTrigger>
        </TabsList>

        {/* Tips Tab */}
        <TabsContent value="tips" className="space-y-3 mt-3">
          {tips.map((tip, index) => (
            <Card key={index} className={tip.priority === 'urgent' ? 'border-red-200 bg-red-50/30' : ''}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${
                      tip.priority === 'urgent' ? 'bg-red-100' :
                      tip.priority === 'high' ? 'bg-amber-100' : 'bg-blue-100'
                    }`}>
                      <tip.icon className={`w-5 h-5 ${
                        tip.priority === 'urgent' ? 'text-red-600' :
                        tip.priority === 'high' ? 'text-amber-600' : 'text-blue-600'
                      }`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-sm">{tip.title}</CardTitle>
                        <Badge variant="outline" className="text-xs">
                          {tip.category}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{tip.date}</p>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-700">{tip.description}</p>
                <Button variant="outline" size="sm" className="mt-3 w-full">
                  Ver más detalles
                </Button>
              </CardContent>
            </Card>
          ))}

          <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
            <CardContent className="pt-4">
              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-sm">¿Necesitas ayuda personalizada?</p>
                  <p className="text-xs text-gray-700 mt-1">
                    Nuestros expertos pueden visitar tu finca y darte asesoría directa.
                  </p>
                  <Button size="sm" className="mt-3 bg-green-600 hover:bg-green-700">
                    Solicitar Visita
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Learning Tab */}
        <TabsContent value="learn" className="space-y-3 mt-3">
          <Card className="bg-gradient-to-r from-purple-600 to-purple-700 text-white">
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <Video className="w-8 h-8" />
                <div>
                  <p className="text-sm">Centro de Capacitación</p>
                  <p className="text-xs text-purple-100 mt-1">
                    Cursos gratuitos para mejorar tu producción
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {courses.map((course, index) => (
            <Card key={index}>
              <CardContent className="pt-4">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm">{course.title}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline" className="text-xs">
                        {course.level}
                      </Badge>
                      <span className="text-xs text-gray-500">{course.duration}</span>
                      <span className="text-xs text-gray-500">• {course.students} estudiantes</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    <Video className="w-4 h-4 mr-2" />
                    Comenzar Curso
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Experts Tab */}
        <TabsContent value="experts" className="space-y-3 mt-3">
          <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <MessageCircle className="w-8 h-8" />
                <div>
                  <p className="text-sm">Consulta con Expertos</p>
                  <p className="text-xs text-blue-100 mt-1">
                    Resuelve tus dudas con profesionales certificados
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {experts.map((expert, index) => (
            <Card key={index}>
              <CardContent className="pt-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm">{expert.name}</p>
                      <p className="text-xs text-gray-600 mt-1">{expert.specialty}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center gap-1">
                          <span className="text-yellow-500">★</span>
                          <span className="text-xs">{expert.rating}</span>
                        </div>
                        {expert.available ? (
                          <Badge className="bg-green-500 text-xs">Disponible</Badge>
                        ) : (
                          <Badge variant="secondary" className="text-xs">No disponible</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      disabled={!expert.available}
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Chat
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-1 bg-green-600 hover:bg-green-700"
                      disabled={!expert.available}
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Llamar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
