import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Função para formatar valores monetários
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

// Função para formatar números
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('pt-BR').format(value);
}

// Função para formatar porcentagens
export function formatPercentage(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value / 100);
}

// Função para calcular a diferença percentual
export function calculatePercentageChange(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
}

// Função para obter a cor baseada na variação percentual
export function getVariationColor(variation: number): string {
  if (variation > 0) return 'text-green-600';
  if (variation < 0) return 'text-red-600';
  return 'text-gray-600';
}

// Função para formatar datas
export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('pt-BR').format(new Date(date));
}

// Função para obter o nome da plataforma
export function getPlatformName(platform: string): string {
  const platforms: Record<string, string> = {
    'google_ads': 'Google Ads',
    'meta_ads': 'Meta Ads',
    'tiktok_ads': 'TikTok Ads',
    'linkedin_ads': 'LinkedIn Ads',
    'google_analytics': 'Google Analytics',
  };
  return platforms[platform] || platform;
}

// Função para obter a cor da plataforma
export function getPlatformColor(platform: string): string {
  const colors: Record<string, string> = {
    'google_ads': 'bg-blue-500',
    'meta_ads': 'bg-blue-600',
    'tiktok_ads': 'bg-black',
    'linkedin_ads': 'bg-blue-700',
    'google_analytics': 'bg-orange-500',
  };
  return colors[platform] || 'bg-gray-500';
} 