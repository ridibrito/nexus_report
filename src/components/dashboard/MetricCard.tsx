import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, formatNumber, formatPercentage, getVariationColor } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: number;
  previousValue?: number;
  format?: 'currency' | 'number' | 'percentage';
  icon?: React.ReactNode;
  description?: string;
}

export function MetricCard({ 
  title, 
  value, 
  previousValue, 
  format = 'number',
  icon,
  description 
}: MetricCardProps) {
  const formatValue = (val: number) => {
    switch (format) {
      case 'currency':
        return formatCurrency(val);
      case 'percentage':
        return formatPercentage(val);
      default:
        return formatNumber(val);
    }
  };

  const getVariation = () => {
    if (!previousValue) return null;
    const variation = ((value - previousValue) / previousValue) * 100;
    return variation;
  };

  const variation = getVariation();
  const variationColor = variation ? getVariationColor(variation) : 'text-gray-600';

  const getVariationIcon = () => {
    if (!variation) return <Minus className="w-4 h-4" />;
    return variation > 0 ? (
      <TrendingUp className="w-4 h-4" />
    ) : (
      <TrendingDown className="w-4 h-4" />
    );
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {icon && (
          <div className="w-4 h-4 text-muted-foreground">
            {icon}
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{formatValue(value)}</div>
        {variation !== null && (
          <div className={`flex items-center text-xs ${variationColor}`}>
            {getVariationIcon()}
            <span className="ml-1">
              {variation > 0 ? '+' : ''}{variation.toFixed(1)}%
            </span>
            <span className="ml-1 text-muted-foreground">vs período anterior</span>
          </div>
        )}
        {description && (
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        )}
      </CardContent>
    </Card>
  );
} 