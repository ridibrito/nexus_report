'use client';

import { useWorkspace } from '@/contexts/WorkspaceContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function ContextDebug() {
  const { activeWorkspace, workspaces, loading } = useWorkspace();

  return (
    <Card className="bg-gray-50 border-gray-200">
      <CardHeader>
        <CardTitle className="text-sm">🔍 Debug - Contexto</CardTitle>
      </CardHeader>
      <CardContent className="text-xs space-y-2">
        <div>
          <strong>Loading:</strong> {loading ? 'Sim' : 'Não'}
        </div>
        <div>
          <strong>Workspaces:</strong> {workspaces.length}
        </div>
        <div>
          <strong>ActiveWorkspace:</strong> {activeWorkspace ? 'Sim' : 'Não'}
        </div>
        {activeWorkspace && (
          <div className="pl-4 space-y-1">
            <div>ID: {activeWorkspace.id}</div>
            <div>Nome: {activeWorkspace.name}</div>
            <div>Email: {activeWorkspace.email}</div>
          </div>
        )}
        <div>
          <strong>Workspaces List:</strong>
          <div className="pl-4 mt-1">
            {workspaces.map((ws, index) => (
              <div key={ws.id} className="text-xs">
                {index + 1}. {ws.name} ({ws.id})
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
} 