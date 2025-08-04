'use client';

import { AuthGuard } from '@/components/auth/AuthGuard';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  FileText, 
  Plus, 
  TrendingUp, 
  Download,
  Share2,
  Edit,
  Trash2,
  X,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react';
import { supabase } from '@/lib/supabase/client';
import { useWorkspace } from '@/contexts/WorkspaceContext';

interface Report {
  id: string;
  name: string;
  description: string;
  type: 'performance' | 'financial' | 'analytics';
  status: 'draft' | 'published' | 'archived';
  created_at: string;
  updated_at: string;
  workspace_id: string;
}

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingReport, setEditingReport] = useState<Report | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    type: 'performance' as 'performance' | 'financial' | 'analytics',
    status: 'draft' as 'draft' | 'published' | 'archived'
  });

  const { activeWorkspace } = useWorkspace();

  useEffect(() => {
    fetchReports();
  }, [activeWorkspace]);

  const fetchReports = async () => {
    if (!activeWorkspace) return;
    
    try {
      const { data, error } = await supabase
        .from('reports')
        .select('*')
        .eq('workspace_id', activeWorkspace.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setReports(data || []);
    } catch (error) {
      console.error('Erro ao buscar relatórios:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!activeWorkspace) {
      alert('Selecione um workspace primeiro');
      return;
    }
    
    try {
      if (editingReport) {
        // Atualizar relatório existente
        const { error } = await supabase
          .from('reports')
          .update({
            name: formData.name,
            description: formData.description,
            type: formData.type,
            status: formData.status,
            updated_at: new Date().toISOString()
          })
          .eq('id', editingReport.id);

        if (error) throw error;
      } else {
        // Criar novo relatório
        const { error } = await supabase
          .from('reports')
          .insert({
            name: formData.name,
            description: formData.description,
            type: formData.type,
            status: formData.status,
            workspace_id: activeWorkspace.id
          });

        if (error) throw error;
      }

      // Resetar formulário e fechar
      setFormData({ 
        name: '', 
        description: '', 
        type: 'performance' as 'performance' | 'financial' | 'analytics',
        status: 'draft' as 'draft' | 'published' | 'archived'
      });
      setEditingReport(null);
      setShowForm(false);
      fetchReports();
    } catch (error) {
      console.error('Erro ao salvar relatório:', error);
    }
  };

  const handleEdit = (report: Report) => {
    setEditingReport(report);
    setFormData({
      name: report.name,
      description: report.description,
      type: report.type,
      status: report.status
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este relatório?')) return;

    try {
      const { error } = await supabase
        .from('reports')
        .delete()
        .eq('id', id);

      if (error) throw error;
      fetchReports();
    } catch (error) {
      console.error('Erro ao excluir relatório:', error);
    }
  };

  const handleDownload = async (report: Report) => {
    // Simular download do relatório
    console.log('Baixando relatório:', report.name);
    alert(`Download do relatório "${report.name}" iniciado`);
  };

  const handleShare = async (report: Report) => {
    // Simular compartilhamento do relatório
    console.log('Compartilhando relatório:', report.name);
    alert(`Relatório "${report.name}" compartilhado com sucesso`);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'performance': return <BarChart3 className="w-4 h-4" />;
      case 'financial': return <TrendingUp className="w-4 h-4" />;
      case 'analytics': return <PieChart className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'performance': return 'Performance';
      case 'financial': return 'Financeiro';
      case 'analytics': return 'Analytics';
      default: return 'Relatório';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published':
        return (
          <Badge variant="secondary" className="bg-green-100 text-green-800">
            Publicado
          </Badge>
        );
      case 'draft':
        return (
          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
            Rascunho
          </Badge>
        );
      case 'archived':
        return (
          <Badge variant="secondary" className="bg-gray-100 text-gray-800">
            Arquivado
          </Badge>
        );
      default:
        return null;
    }
  };

  const stats = {
    total: reports.length,
    published: reports.filter(r => r.status === 'published').length,
    draft: reports.filter(r => r.status === 'draft').length,
    performance: reports.filter(r => r.type === 'performance').length
  };

  return (
    <AuthGuard>
      <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Relatórios</h1>
          <p className="text-gray-600 mt-2">
            Crie e gerencie seus relatórios de marketing e analytics
          </p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Novo Relatório
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Relatórios</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">
              {stats.total > 0 ? '+3 este mês' : 'Nenhum relatório ainda'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Publicados</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.published}</div>
            <p className="text-xs text-muted-foreground">
              {stats.total > 0 ? `${Math.round((stats.published / stats.total) * 100)}% do total` : 'Nenhum publicado'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rascunhos</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.draft}</div>
            <p className="text-xs text-muted-foreground">
              Aguardando publicação
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Performance</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.performance}</div>
            <p className="text-xs text-muted-foreground">
              Relatórios de performance
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">
                {editingReport ? 'Editar Relatório' : 'Novo Relatório'}
              </h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setShowForm(false);
                  setEditingReport(null);
                  setFormData({ 
                    name: '', 
                    description: '', 
                    type: 'performance' as 'performance' | 'financial' | 'analytics',
                    status: 'draft' as 'draft' | 'published' | 'archived'
                  });
                }}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Nome</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Nome do relatório"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Descrição</label>
                <Input
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Descrição do relatório"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Tipo</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                  className="w-full p-2 border rounded-md"
                >
                  <option value="performance">Performance</option>
                  <option value="financial">Financeiro</option>
                  <option value="analytics">Analytics</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className="w-full p-2 border rounded-md"
                >
                  <option value="draft">Rascunho</option>
                  <option value="published">Publicado</option>
                  <option value="archived">Arquivado</option>
                </select>
              </div>

              <div className="flex space-x-2">
                <Button type="submit" className="flex-1">
                  {editingReport ? 'Atualizar' : 'Criar'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowForm(false);
                    setEditingReport(null);
                    setFormData({ 
                      name: '', 
                      description: '', 
                      type: 'performance' as 'performance' | 'financial' | 'analytics',
                      status: 'draft' as 'draft' | 'published' | 'archived'
                    });
                  }}
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reports List */}
      <Card>
        <CardHeader>
          <CardTitle>Seus Relatórios</CardTitle>
          <CardDescription>
            Lista de todos os seus relatórios e análises
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              <p className="mt-2 text-gray-600">Carregando relatórios...</p>
            </div>
          ) : reports.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum relatório ainda</h3>
              <p className="text-gray-600 mb-4">Crie seu primeiro relatório para começar</p>
              <Button onClick={() => setShowForm(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Criar Relatório
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {reports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      {getTypeIcon(report.type)}
                    </div>
                    <div>
                      <h3 className="font-medium">{report.name}</h3>
                      <p className="text-sm text-gray-600">{report.description}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        {getStatusBadge(report.status)}
                        <span className="text-xs text-gray-500">
                          {getTypeLabel(report.type)} • Criado em {new Date(report.created_at).toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDownload(report)}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleShare(report)}
                      >
                        <Share2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(report)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(report.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
    </AuthGuard>
  );
} 