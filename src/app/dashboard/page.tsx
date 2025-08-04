'use client';

import { AuthGuard } from '@/components/auth/AuthGuard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  Eye, 
  MousePointer,
  BarChart3,
  Calendar,
  Target,
  Zap,
  AlertTriangle,
  Plus,
  FileText,
  Settings
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import Link from 'next/link';

interface DashboardStats {
  totalWorkspaces: number;
  totalIntegrations: number;
  totalReports: number;
  connectedIntegrations: number;
}

export default function DashboardPage() {
  const { activeWorkspace } = useWorkspace();
  const [stats, setStats] = useState<DashboardStats>({
    totalWorkspaces: 0,
    totalIntegrations: 0,
    totalReports: 0,
    connectedIntegrations: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Buscar estatísticas do usuário
      const { data: workspaces } = await supabase
        .from('workspaces')
        .select('id')
        .eq('user_id', user.id);

      const { data: integrations } = await supabase
        .from('workspace_integrations')
        .select('status')
        .in('workspace_id', workspaces?.map(w => w.id) || []);

      const { data: reports } = await supabase
        .from('reports')
        .select('id')
        .in('workspace_id', workspaces?.map(w => w.id) || []);

      setStats({
        totalWorkspaces: workspaces?.length || 0,
        totalIntegrations: integrations?.length || 0,
        totalReports: reports?.length || 0,
        connectedIntegrations: integrations?.filter(i => i.status === 'connected').length || 0
      });
    } catch (error) {
      console.error('Erro ao buscar estatísticas:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <AuthGuard>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-2 text-gray-600">Carregando dashboard...</p>
          </div>
        </div>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Visão geral dos seus dados e performance
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Clientes</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalWorkspaces}</div>
              <p className="text-xs text-gray-600">
                Total de clientes
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Integrações</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.connectedIntegrations}</div>
              <p className="text-xs text-green-600 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                {stats.totalIntegrations} total
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Relatórios</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalReports}</div>
              <p className="text-xs text-gray-600">
                Total de relatórios
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Status</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.totalWorkspaces > 0 ? 'Ativo' : 'Vazio'}
              </div>
              <p className="text-xs text-gray-600">
                Sistema {stats.totalWorkspaces > 0 ? 'em uso' : 'sem dados'}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Ações Rápidas</CardTitle>
              <CardDescription>
                Acesse rapidamente as funcionalidades mais usadas
              </CardDescription>
            </CardHeader>
            <CardContent>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <Link href="/workspaces" className="block">
                   <Button variant="outline" className="h-20 w-full flex-col space-y-2">
                     <Users className="w-6 h-6" />
                     <span>Gerenciar Clientes</span>
                   </Button>
                 </Link>
                 
                 <Link href="/settings" className="block">
                   <Button variant="outline" className="h-20 w-full flex-col space-y-2">
                     <Settings className="w-6 h-6" />
                     <span>Configurar Integrações</span>
                   </Button>
                 </Link>
                 
                 <Link href="/reports" className="block">
                   <Button variant="outline" className="h-20 w-full flex-col space-y-2">
                     <FileText className="w-6 h-6" />
                     <span>Criar Relatórios</span>
                   </Button>
                 </Link>
                 
                 <Link href="/workspaces" className="block">
                   <Button variant="outline" className="h-20 w-full flex-col space-y-2">
                     <Plus className="w-6 h-6" />
                     <span>Novo Cliente</span>
                   </Button>
                 </Link>
               </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Status do Sistema</CardTitle>
              <CardDescription>
                Informações sobre o estado atual do sistema
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Banco de Dados</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    Conectado
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Autenticação</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    Ativo
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Integrações</span>
                  <Badge variant="secondary" className={stats.connectedIntegrations > 0 ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}>
                    {stats.connectedIntegrations > 0 ? `${stats.connectedIntegrations} ativas` : 'Nenhuma ativa'}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Relatórios</span>
                  <Badge variant="secondary" className={stats.totalReports > 0 ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-800"}>
                    {stats.totalReports} criados
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Welcome Message */}
        {stats.totalWorkspaces === 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Bem-vindo ao Nexus Reports!</CardTitle>
              <CardDescription>
                Comece criando seu primeiro cliente para gerenciar integrações e relatórios
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-4">
                <div className="text-gray-500">
                  <Users className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg font-medium text-gray-700 mb-2">
                    Nenhum cliente cadastrado
                  </p>
                  <p className="text-sm text-gray-500 mb-4">
                    Crie seu primeiro cliente para começar a usar o sistema
                  </p>
                </div>
                <Link href="/workspaces">
                  <Button className="w-full md:w-auto">
                    <Plus className="w-4 h-4 mr-2" />
                    Criar Primeiro Cliente
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AuthGuard>
  );
} 