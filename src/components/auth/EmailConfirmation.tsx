'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, CheckCircle } from 'lucide-react';
import Link from 'next/link';

interface EmailConfirmationProps {
  email?: string;
}

export function EmailConfirmation({ email }: EmailConfirmationProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-6 h-6 text-green-600" />
          </div>
          <CardTitle className="text-2xl">Conta Criada com Sucesso!</CardTitle>
          <CardDescription>
            Verifique seu email para confirmar sua conta
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <Mail className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">
              Enviamos um link de confirmação para:
            </p>
            <p className="font-medium text-foreground mt-1">
              {email || 'seu@email.com'}
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
            <p className="text-sm text-blue-800">
              <strong>Importante:</strong> Clique no link no seu email para ativar sua conta e começar a usar o Nexus Reports.
            </p>
          </div>

          <div className="space-y-2">
            <Button asChild className="w-full">
              <Link href="/login">
                Ir para o Login
              </Link>
            </Button>
            
            <div className="text-center text-sm text-muted-foreground">
              <span>Não recebeu o email? </span>
              <button className="text-primary hover:underline">
                Reenviar
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 