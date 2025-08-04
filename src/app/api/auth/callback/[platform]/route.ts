import { NextRequest, NextResponse } from 'next/server';
import { IntegrationService } from '@/lib/integrations/integrationService';
import { PlatformType } from '@/lib/integrations/types';

export async function GET(
  request: NextRequest,
  { params }: { params: { platform: string } }
) {
  try {
    const platform = params.platform as PlatformType;
    const searchParams = request.nextUrl.searchParams;
    const code = searchParams.get('code');
    const state = searchParams.get('state');
    const error = searchParams.get('error');

    // Verificar se é um callback de desenvolvimento (mock)
    if (code === 'mock_code') {
      console.log(`🎭 Simulando callback OAuth para ${platform}`);
      
      // Simular sucesso para desenvolvimento
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/settings?success=connected&platform=${platform}`
      );
    }

    if (error) {
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/settings?error=true&platform=${platform}&message=${encodeURIComponent(error)}`
      );
    }

    if (!code || !state) {
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/settings?error=true&platform=${platform}&message=${encodeURIComponent('Código ou estado OAuth não encontrado')}`
      );
    }

    // Processar callback OAuth
    const result = await IntegrationService.handleOAuthCallback(platform, code, state);

    if (result.success) {
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/settings?success=connected&platform=${platform}`
      );
    } else {
      return NextResponse.redirect(
        `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/settings?error=true&platform=${platform}&message=${encodeURIComponent(result.error || 'Erro desconhecido')}`
      );
    }

  } catch (error: any) {
    console.error(`Erro no callback ${params.platform}:`, error);
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/settings?error=true&platform=${params.platform}&message=${encodeURIComponent(error.message || 'Erro interno')}`
    );
  }
} 