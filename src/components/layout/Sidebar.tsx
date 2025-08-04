'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, 
  Building2, 
  FileText, 
  Settings, 
  BarChart3,
  ChevronDown,
  Plus,
  Check
} from 'lucide-react';
import { useWorkspace } from '@/contexts/WorkspaceContext';

const navigation = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    name: 'Clientes',
    href: '/workspaces',
    icon: Building2,
  },
  {
    name: 'Relatórios',
    href: '/reports',
    icon: FileText,
  },
  {
    name: 'Analytics',
    href: '/analytics',
    icon: BarChart3,
  },
  {
    name: 'Configurações',
    href: '/settings',
    icon: Settings,
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { activeWorkspace, setActiveWorkspace, workspaces, loading } = useWorkspace();
  const [showWorkspaceSelector, setShowWorkspaceSelector] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleWorkspaceChange = (workspace: any) => {
    setActiveWorkspace(workspace);
    setShowWorkspaceSelector(false);
  };

  // Fechar dropdown quando clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowWorkspaceSelector(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">N</span>
          </div>
          <span className="font-semibold text-lg">Nexus Reports</span>
        </div>
      </div>

      {/* Workspace Selector */}
      <div className="p-4 border-b border-gray-200" ref={dropdownRef}>
        <Button
          variant="outline"
          className="w-full justify-between"
          onClick={() => setShowWorkspaceSelector(!showWorkspaceSelector)}
        >
          <div className="flex items-center space-x-2">
            <Building2 className="w-4 h-4" />
            <span className="text-sm font-medium">
              {activeWorkspace ? activeWorkspace.name : 'Selecionar Cliente'}
            </span>
          </div>
          <ChevronDown className="w-4 h-4" />
        </Button>
        
        {/* Dropdown de Clientes */}
        {showWorkspaceSelector && (
          <div className="mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
            {loading ? (
              <div className="p-3 text-sm text-gray-500">Carregando...</div>
            ) : workspaces.length === 0 ? (
              <div className="p-3 text-sm text-gray-500">Nenhum cliente encontrado</div>
            ) : (
              <div className="py-1">
                {workspaces.map((workspace) => (
                  <button
                    key={workspace.id}
                    onClick={() => handleWorkspaceChange(workspace)}
                    className={`w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center justify-between ${
                      activeWorkspace?.id === workspace.id ? 'bg-blue-50 text-blue-700' : 'text-gray-700'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <Building2 className="w-4 h-4" />
                      <span className="truncate">{workspace.name}</span>
                    </div>
                    {activeWorkspace?.id === workspace.id && (
                      <Check className="w-4 h-4 text-blue-600" />
                    )}
                  </button>
                ))}
                <div className="border-t border-gray-200 mt-1 pt-1">
                  <a
                    href="/workspaces"
                    className="flex items-center space-x-2 px-3 py-2 text-sm text-blue-600 hover:bg-blue-50"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Novo Cliente</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <a
                key={item.name}
                href={item.href}
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-orange-50 text-orange-700 border border-orange-200'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </a>
            );
          })}
        </div>
      </nav>

      {/* Client Info */}
      {activeWorkspace && (
        <div className="p-4 border-t border-gray-200">
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-2">
              <Building2 className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-900">
                Cliente Ativo
              </span>
            </div>
            <div className="text-sm text-gray-600">
              <div className="font-medium">{activeWorkspace.name}</div>
              <div className="text-xs text-gray-500">
                {activeWorkspace.integrations_count || 0} integrações • {activeWorkspace.reports_count || 0} relatórios
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 