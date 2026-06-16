import ReactECharts from 'echarts-for-react';
import { useAssetStore } from '@/store/useAssetStore';
import { useMemo } from 'react';
import { formatCurrency } from '@/utils/format';

export default function TrendLineChart() {
  const { getTrendData, period } = useAssetStore();
  const trendData = getTrendData();

  const option = useMemo(() => {
    const dates = trendData.map((item) => item.date);
    const values = trendData.map((item) => item.value);

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(10, 22, 40, 0.9)',
        borderColor: 'rgba(0, 212, 255, 0.3)',
        textStyle: {
          color: '#e0f4ff',
          fontSize: 12,
        },
        formatter: (params: any) => {
          const data = params[0];
          return `<div style="padding: 4px 8px;">
            <div style="margin-bottom: 4px; color: #7eb8da;">${data.axisValue}</div>
            <div style="color: #00d4ff; font-size: 14px; font-weight: bold;">资产总值：${formatCurrency(data.value)}</div>
          </div>`;
        },
      },
      grid: {
        top: 30,
        right: 20,
        bottom: 30,
        left: 60,
        containLabel: false,
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: dates,
        axisLine: {
          lineStyle: {
            color: 'rgba(0, 212, 255, 0.2)',
          },
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          color: '#7eb8da',
          fontSize: 11,
        },
        splitLine: {
          show: false,
        },
      },
      yAxis: {
        type: 'value',
        axisLine: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        axisLabel: {
          color: '#7eb8da',
          fontSize: 11,
          formatter: (value: number) => {
            return (value / 100000000).toFixed(0) + '亿';
          },
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(0, 212, 255, 0.08)',
            type: 'dashed',
          },
        },
      },
      series: [
        {
          name: '资产总值',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          symbolSize: 8,
          showSymbol: true,
          lineStyle: {
            color: '#00d4ff',
            width: 2,
            shadowColor: 'rgba(0, 212, 255, 0.5)',
            shadowBlur: 10,
          },
          itemStyle: {
            color: '#00d4ff',
            borderColor: '#fff',
            borderWidth: 2,
            shadowColor: 'rgba(0, 212, 255, 0.8)',
            shadowBlur: 10,
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(0, 212, 255, 0.4)' },
                { offset: 0.5, color: 'rgba(0, 212, 255, 0.15)' },
                { offset: 1, color: 'rgba(0, 212, 255, 0)' },
              ],
            },
          },
          data: values,
        },
      ],
      animationDuration: 1500,
      animationEasing: 'cubicOut',
    };
  }, [trendData]);

  return (
    <div className="dash-card h-full p-5 flex flex-col">
      <div className="dash-card-corner tl" />
      <div className="dash-card-corner tr" />
      <div className="dash-card-corner bl" />
      <div className="dash-card-corner br" />

      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base font-semibold text-dash-text flex items-center gap-2">
          <span className="w-1 h-4 bg-dash-cyan rounded-full" />
          资产价值趋势
          <span className="text-xs font-normal text-dash-text-secondary">
            （{period === 'month' ? '近12个月' : '近4季度'}）
          </span>
        </h3>
      </div>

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
