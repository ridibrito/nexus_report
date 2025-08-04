'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '@/lib/supabase/client';

interface Client {
  id: string;
  name: string;
  email: string;
  phone?: string;
  website?: string;
  industry?: string;
  created_at: string;
  integrations_count?: number;
  reports_count?: number;
}

interface WorkspaceContextType {
  activeWorkspace: Client | null;
  setActiveWorkspace: (client: Client | null) => void;
  workspaces: Client[];
  loading: boolean;
  refreshWorkspaces: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [activeWorkspace, setActiveWorkspace] = useState<Client | null>(null);
  const [workspaces, setWorkspaces] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchWorkspaces = async () => {
    try {
      setLoading(true);
      
      // Tentar buscar dados reais do banco
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        const { data: workspaces, error } = await supabase
          .from('workspaces')
          .select(`
            *,
            workspace_integrations(count),
            reports(count)
          `)
          .order('created_at', { ascending: false });

        if (error) {
          console.error('Erro ao buscar workspaces reais:', error);
        } else if (workspaces && workspaces.length > 0) {
          const clients: Client[] = workspaces.map(workspace => ({
            id: workspace.id,
            name: workspace.name,
            email: workspace.email || '',
            phone: workspace.phone || '',
            website: workspace.website || '',
            industry: workspace.industry || '',
            created_at: workspace.created_at,
            integrations_count: workspace.workspace_integrations?.[0]?.count || 0,
            reports_count: workspace.reports?.[0]?.count || 0
          }));

          setWorkspaces(clients);
          
          if (!activeWorkspace) {
            setActiveWorkspace(clients[0]);
          }
          return;
        }
      }
      
      // Fallback para dados mockados
      const mockClients: Client[] = [
        {
          id: '550e8400-e29b-41d4-a716-446655440000',
          name: 'coruss consultoria',
          email: 'contato@coruss.com.br',
          phone: '(11) 99999-9999',
          website: 'https://coruss.com.br',
          industry: 'Consultoria',
          created_at: new Date().toISOString(),
          integrations_count: 0,
          reports_count: 0
        }
      ];

      setWorkspaces(mockClients);
      
      if (!activeWorkspace) {
        setActiveWorkspace(mockClients[0]);
      }
    } catch (error) {
      console.error('Erro ao buscar workspaces:', error);
      setWorkspaces([]);
      setActiveWorkspace(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkspaces();
  }, []);

  const refreshWorkspaces = () => {
    fetchWorkspaces();
  };

  return (
    <WorkspaceContext.Provider
      value={{
        activeWorkspace,
        setActiveWorkspace,
        workspaces,
        loading,
        refreshWorkspaces
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (context === undefined) {
    throw new Error('useWorkspace deve ser usado dentro de um WorkspaceProvider');
  }
  return context;
} 