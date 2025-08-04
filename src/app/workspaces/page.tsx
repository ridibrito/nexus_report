'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Building2, 
  Plus, 
  Search, 
  Users, 
  Settings, 
  FileText,
  BarChart3,
  Globe,
  Mail,
  Phone,
  Calendar,
  Edit,
  Trash2,
  Eye
} from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';
import { supabase } from '@/lib/supabase/client';

interface Client {
  id: string;
  name: string;
  email: string;
  phone?: string;
  website?: string;
  industry?: string;
  logo_url?: string;
  created_at: string;
  integrations_count?: number;
  reports_count?: number;
}

export default function WorkspacesPage() {
  const { activeWorkspace, setActiveWorkspace } = useWorkspace();
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newClient, setNewClient] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    industry: '',
    logo_url: ''
  });

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('workspaces')
        .select(`
          *,
          integrations:workspace_integrations(count),
          reports:reports(count)
        `)
        .eq('user_id', user.id);

      if (error) {
        console.error('Erro ao buscar clientes:', error);
        return;
      }

      const clientsWithCounts = data?.map(client => ({
        ...client,
        integrations_count: client.integrations?.[0]?.count || 0,
        reports_count: client.reports?.[0]?.count || 0
      })) || [];

      setClients(clientsWithCounts);
    } catch (error) {
      console.error('Erro ao buscar clientes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateClient = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('workspaces')
        .insert([
          {
            name: newClient.name,
            email: newClient.email,
            phone: newClient.phone,
            website: newClient.website,
            industry: newClient.industry,
            user_id: user.id
          }
        ])
        .select()
        .single();

      if (error) {
        console.error('Erro ao criar cliente:', error);
        return;
      }

      setClients([...clients, data]);
      setNewClient({ name: '', email: '', phone: '', website: '', industry: '', logo_url: '' });
      setShowCreateForm(false);
    } catch (error) {
      console.error('Erro ao criar cliente:', error);
    }
  };

  const handleSelectClient = (client: Client) => {
    setActiveWorkspace(client);
  };

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getIndustryColor = (industry: string) => {
    const colors: { [key: string]: string } = {
      'e-commerce': 'bg-blue-100 text-blue-800',
      'saas': 'bg-green-100 text-green-800',
      'consultoria': 'bg-purple-100 text-purple-800',
      'educação': 'bg-yellow-100 text-yellow-800',
      'saúde': 'bg-red-100 text-red-800',
      'fintech': 'bg-indigo-100 text-indigo-800',
      'outros': 'bg-gray-100 text-gray-800'
    };
    return colors[industry] || colors['outros'];
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-2 text-gray-600">Carregando clientes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Clientes</h1>
          <p className="text-gray-600 mt-2">
            Gerencie seus clientes e suas integrações
          </p>
        </div>
        <Button onClick={() => setShowCreateForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Novo Cliente
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          placeholder="Buscar clientes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Create Client Form */}
      {showCreateForm && (
        <Card>
          <CardHeader>
            <CardTitle>Novo Cliente</CardTitle>
            <CardDescription>
              Adicione um novo cliente para gerenciar suas integrações
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Nome da Empresa</label>
                <Input
                  value={newClient.name}
                  onChange={(e) => setNewClient({...newClient, name: e.target.value})}
                  placeholder="Nome da empresa"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Email</label>
                <Input
                  type="email"
                  value={newClient.email}
                  onChange={(e) => setNewClient({...newClient, email: e.target.value})}
                  placeholder="contato@empresa.com"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Telefone</label>
                <Input
                  value={newClient.phone}
                  onChange={(e) => setNewClient({...newClient, phone: e.target.value})}
                  placeholder="(11) 99999-9999"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Website</label>
                <Input
                  value={newClient.website}
                  onChange={(e) => setNewClient({...newClient, website: e.target.value})}
                  placeholder="https://empresa.com"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Setor</label>
              <select
                value={newClient.industry}
                onChange={(e) => setNewClient({...newClient, industry: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="">Selecione um setor</option>
                <option value="e-commerce">E-commerce</option>
                <option value="saas">SaaS</option>
                <option value="consultoria">Consultoria</option>
                <option value="educação">Educação</option>
                <option value="saúde">Saúde</option>
                <option value="fintech">Fintech</option>
                <option value="outros">Outros</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">URL do Logo (opcional)</label>
              <Input
                value={newClient.logo_url}
                onChange={(e) => setNewClient({...newClient, logo_url: e.target.value})}
                placeholder="https://empresa.com/logo.png"
              />
            </div>
            <div className="flex space-x-2">
              <Button onClick={handleCreateClient}>
                Criar Cliente
              </Button>
              <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                Cancelar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Clients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClients.map((client) => (
          <Card 
            key={client.id} 
            className={`cursor-pointer transition-all hover:shadow-lg ${
              activeWorkspace?.id === client.id ? 'ring-2 ring-blue-500' : ''
            }`}
            onClick={() => handleSelectClient(client)}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center overflow-hidden">
                  {client.logo_url ? (
                    <img 
                      src={client.logo_url} 
                      alt={`Logo ${client.name}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                  ) : null}
                  <Building2 className={`w-6 h-6 text-blue-600 ${client.logo_url ? 'hidden' : ''}`} />
                </div>
                <div className="flex space-x-1">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      // TODO: Implementar edição
                      console.log('Editar cliente:', client.id);
                    }}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      // TODO: Implementar exclusão
                      console.log('Excluir cliente:', client.id);
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <CardTitle className="text-lg">{client.name}</CardTitle>
              <CardDescription className="flex items-center">
                <Mail className="w-4 h-4 mr-1" />
                {client.email}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Setor</span>
                <Badge className={getIndustryColor(client.industry || 'outros')}>
                  {client.industry || 'Não definido'}
                </Badge>
              </div>
              
              {client.phone && (
                <div className="flex items-center text-sm text-gray-600">
                  <Phone className="w-4 h-4 mr-2" />
                  {client.phone}
                </div>
              )}
              
              {client.website && (
                <div className="flex items-center text-sm text-gray-600">
                  <Globe className="w-4 h-4 mr-2" />
                  {client.website}
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t">
                <div className="flex items-center text-sm text-gray-600">
                  <Settings className="w-4 h-4 mr-1" />
                  {client.integrations_count} integrações
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <FileText className="w-4 h-4 mr-1" />
                  {client.reports_count} relatórios
                </div>
              </div>

              <div className="flex space-x-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Navegar para configurações do cliente
                  }}
                >
                  <Settings className="w-4 h-4 mr-1" />
                  Configurar
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Navegar para relatórios do cliente
                  }}
                >
                  <BarChart3 className="w-4 h-4 mr-1" />
                  Relatórios
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredClients.length === 0 && !loading && (
        <div className="text-center py-12">
          <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Nenhum cliente encontrado
          </h3>
          <p className="text-gray-600 mb-4">
            {searchTerm ? 'Tente ajustar sua busca.' : 'Comece adicionando seu primeiro cliente.'}
          </p>
          {!searchTerm && (
            <Button onClick={() => setShowCreateForm(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Adicionar Cliente
            </Button>
          )}
        </div>
      )}
    </div>
  );
} 