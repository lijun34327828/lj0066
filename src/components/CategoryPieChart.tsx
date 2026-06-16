import ReactECharts from 'echarts-for-react';
import { assetCategories } from '@/store/useAssetStore';
import { formatCurrency } from '@/utils/format';
import { useMemo } from 'react';

const categoryColors = {
  realEstate: '#00d4ff',
  aircraft: '#ffc107',
  artwork: '#ff6b9d',
  financial: '#00ff88',
};

export default function CategoryPieChart() {
  const totalValue = assetCategories.reduce((sum, item) => sum + item.value, 0);

  const option = useMemo(() => {
    const data = assetCategories.map((item) => ({
      value: item.value,
      name: item.name,
      itemStyle: {
        color: categoryColors[item.id as keyof typeof categoryColors],
      },
    }));

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(10, 22, 40, 0.9)',
        borderColor: 'rgba(0, 212, 255, 0.3)',
        textStyle: {
          color: '#e0f4ff',
          fontSize: 12,
        },
        formatter: (params: any) => {
          return `<div style="padding: 4px 8px;">
            <div style="margin-bottom: 4px; color: #e0f4ff;">${params.name}</div>
            <div style="color: ${params.color};">${formatCurrency(params.value)} (${params.percent}%)</div>
          </div>`;
        },
      },
      legend: {
        orient: 'vertical',
        right: 10,
        top: 'center',
        itemWidth: 12,
        itemHeight: 12,
        itemGap: 16,
        textStyle: {
          color: '#7eb8da',
          fontSize: 12,
        },
        formatter: (name: string) => {
          const item = assetCategories.find((c) => c.name === name);
          if (item) {
            return `${name}  ${item.percentage}%`;
          }
          return name;
        },
      },
      series: [
        {
          name: '资产分类',
          type: 'pie',
          radius: ['55%', '75%'],
          center: ['38%', '50%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 4,
            borderColor: '#0a1628',
            borderWidth: 2,
          },
          label: {
            show: false,
          },
          emphasis: {
            label: {
              show: false,
            },
            itemStyle: {
              shadowBlur: 20,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)',
            },
          },
          labelLine: {
            show: false,
          },
          data: data,
        },
      ],
      graphic: [
        {
          type: 'text',
          left: '38%',
          top: '42%',
          style: {
            text: '总资产',
            textAlign: 'center',
            fill: '#7eb8da',
            fontSize: 12,
          },
        },
        {
          type: 'text',
          left: '38%',
          top: '52%',
          style: {
            text: formatCurrency(totalValue),
            textAlign: 'center',
            fill: '#00d4ff',
            fontSize: 18,
            fontWeight: 'bold',
          },
        },
      ],
      animationDuration: 1500,
      animationEasing: 'cubicOut',
    };
  }, [totalValue]);

  return (
    <div className="dash-card h-full p-5 flex flex-col">
      <div className="dash-card-corner tl" />
      <div className="dash-card-corner tr" />
      <div className="dash-card-corner bl" />
      <div className="dash-card-corner br" />

      <h3 className="text-base font-semibold text-dash-text flex items-center gap-2 mb-3">
        <span className="w-1 h-4 bg-dash-cyan rounded-full" />
        资产分类占比
      </h3>

      <div className="flex-1 min-h-0">
        <ReactECharts
          option={option}
          style={{ width: '100%', height: '100%' }}
          opts={{ renderer: 'canvas' }}
        />
      </div>
    </div>
  );
}
