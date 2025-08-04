import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart3, TrendingUp, TrendingDown, Eye, MousePointer, Users } from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600 mt-2">
            Análises detalhadas e insights de performance
          </p>
        </div>
        <Button>
          <BarChart3 className="w-4 h-4 mr-2" />
          Exportar Dados
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Impressões</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.4M</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="w-3 h-3 mr-1" />
              +12.5%
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cliques</CardTitle>
            <MousePointer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156K</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="w-3 h-3 mr-1" />
              +8.2%
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversões</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.2K</div>
            <div className="flex items-center text-xs text-red-600">
              <TrendingDown className="w-3 h-3 mr-1" />
              -2.1%
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CTR</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6.5%</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="w-3 h-3 mr-1" />
              +0.8%
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance by Platform */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Performance por Plataforma</CardTitle>
            <CardDescription>
              Comparativo de métricas entre plataformas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="font-medium">Google Ads</span>
                </div>
                <div className="text-right">
                  <div className="font-medium">R$ 45.2K</div>
                  <div className="text-xs text-green-600">+15.3%</div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="font-medium">Meta Ads</span>
                </div>
                <div className="text-right">
                  <div className="font-medium">R$ 32.8K</div>
                  <div className="text-xs text-green-600">+8.7%</div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
                  <span className="font-medium">TikTok Ads</span>
                </div>
                <div className="text-right">
                  <div className="font-medium">R$ 18.5K</div>
                  <div className="text-xs text-red-600">-3.2%</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Campanhas</CardTitle>
            <CardDescription>
              Campanhas com melhor performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h4 className="font-medium">Black Friday 2024</h4>
                  <p className="text-sm text-gray-600">Google Ads</p>
                </div>
                <div className="text-right">
                  <div className="font-medium">R$ 12.5K</div>
                  <div className="text-xs text-green-600">ROAS: 4.2x</div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h4 className="font-medium">Produtos Premium</h4>
                  <p className="text-sm text-gray-600">Meta Ads</p>
                </div>
                <div className="text-right">
                  <div className="font-medium">R$ 8.9K</div>
                  <div className="text-xs text-green-600">ROAS: 3.8x</div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h4 className="font-medium">Awareness Brand</h4>
                  <p className="text-sm text-gray-600">TikTok Ads</p>
                </div>
                <div className="text-right">
                  <div className="font-medium">R$ 5.2K</div>
                  <div className="text-xs text-green-600">ROAS: 2.1x</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Atividade Recente</CardTitle>
          <CardDescription>
            Últimas atualizações e eventos importantes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-3 border rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Nova campanha criada</p>
                <p className="text-xs text-gray-600">Black Friday 2024 - Google Ads</p>
              </div>
              <span className="text-xs text-gray-500">2h atrás</span>
            </div>

            <div className="flex items-center space-x-4 p-3 border rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Orçamento atualizado</p>
                <p className="text-xs text-gray-600">Meta Ads - +R$ 2.5K</p>
              </div>
              <span className="text-xs text-gray-500">4h atrás</span>
            </div>

            <div className="flex items-center space-x-4 p-3 border rounded-lg">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Alerta de orçamento</p>
                <p className="text-xs text-gray-600">TikTok Ads atingiu 85% do orçamento</p>
              </div>
              <span className="text-xs text-gray-500">6h atrás</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 