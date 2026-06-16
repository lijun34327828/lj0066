import { useMemo } from 'react';
import { mapHeatData } from '@/store/useAssetStore';
import { formatCurrency, formatPercent } from '@/utils/format';
import { useState } from 'react';

export default function WorldMapChart() {
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);

  const cities = useMemo(() => {
    return mapHeatData.map((city) => {
      const x = ((city.lng + 180) / 360) * 100;
      const y = ((90 - city.lat) / 150) * 100;
      const size = Math.max(8, Math.min(28, Math.sqrt(city.value) / 400));
      let color = '#00d4ff';
      if (city.profitRate >= 6) color = '#00ff88';
      else if (city.profitRate >= 3) color = '#00d4ff';
      else if (city.profitRate >= 0) color = '#ffc107';
      else color = '#ff4757';

      return {
        ...city,
        x,
        y,
        size,
        color,
      };
    });
  }, []);

  const connections = [
    { from: '北京', to: '纽约' },
    { from: '北京', to: '伦敦' },
    { from: '纽约', to: '迪拜' },
    { from: '新加坡', to: '东京' },
    { from: '苏黎世', to: '巴黎' },
  ];

  const getConnectionPath = (from: string, to: string) => {
    const fromCity = cities.find((c) => c.name === from);
    const toCity = cities.find((c) => c.name === to);
    if (!fromCity || !toCity) return '';

    const midX = (fromCity.x + toCity.x) / 2;
    const midY = Math.min(fromCity.y, toCity.y) - 15;

    return `M ${fromCity.x} ${fromCity.y} Q ${midX} ${midY} ${toCity.x} ${toCity.y}`;
  };

  return (
    <div className="dash-card h-full p-5 flex flex-col relative overflow-hidden">
      <div className="dash-card-corner tl" />
      <div className="dash-card-corner tr" />
      <div className="dash-card-corner bl" />
      <div className="dash-card-corner br" />

      <div className="relative z-10 flex items-center justify-between mb-3 flex-shrink-0">
        <h3 className="text-base font-semibold text-dash-text flex items-center gap-2">
          <span className="w-1 h-4 bg-dash-cyan rounded-full" />
          全球资产分布
          <span className="text-xs font-normal text-dash-text-secondary">
            （地图热力图）
          </span>
        </h3>
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-dash-green" />
            <span className="text-dash-text-secondary">高收益</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-dash-cyan" />
            <span className="text-dash-text-secondary">稳健</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-dash-gold" />
            <span className="text-dash-text-secondary">一般</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-dash-red" />
            <span className="text-dash-text-secondary">亏损</span>
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-0 relative w-full">
        <svg
          className="w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <pattern
              id="mapGrid"
              x="0"
              y="0"
              width="5"
              height="5"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 5 0 L 0 0 0 5"
                fill="none"
                stroke="rgba(0, 212, 255, 0.08)"
                strokeWidth="0.1"
              />
            </pattern>
            <radialGradient id="glowGreen" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00ff88" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#00ff88" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="glowCyan" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="glowGold" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffc107" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#ffc107" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="glowRed" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ff4757" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#ff4757" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect x="0" y="0" width="100" height="100" fill="url(#mapGrid)" />

          <g opacity="0.15">
            <path
              d="M 15 30 Q 25 20 40 25 Q 55 22 70 28 Q 85 32 90 40 Q 85 55 75 60 Q 60 65 45 62 Q 30 58 20 50 Q 12 40 15 30 Z"
              fill="none"
              stroke="#00d4ff"
              strokeWidth="0.3"
            />
            <path
              d="M 35 55 Q 45 50 55 55 Q 65 60 70 70 Q 65 80 55 85 Q 40 82 35 70 Q 32 60 35 55 Z"
              fill="none"
              stroke="#00d4ff"
              strokeWidth="0.3"
            />
            <path
              d="M 60 25 Q 75 20 88 30 Q 92 45 85 55 Q 75 60 65 55 Q 58 45 60 35 Z"
              fill="none"
              stroke="#00d4ff"
              strokeWidth="0.3"
            />
            <path
              d="M 25 25 Q 35 20 48 28 Q 52 38 45 48 Q 35 50 28 45 Q 22 35 25 25 Z"
              fill="none"
              stroke="#00d4ff"
              strokeWidth="0.3"
            />
            <path
              d="M 75 70 Q 85 68 92 75 Q 90 85 82 90 Q 75 88 72 80 Z"
              fill="none"
              stroke="#00d4ff"
              strokeWidth="0.3"
            />
          </g>

          {connections.map((conn, idx) => (
            <g key={idx}>
              <path
                d={getConnectionPath(conn.from, conn.to)}
                fill="none"
                stroke="rgba(0, 212, 255, 0.2)"
                strokeWidth="0.2"
              />
              <circle r="0.8" fill="#00d4ff">
                <animateMotion
                  dur={`${4 + idx * 0.5}s`}
                  repeatCount="indefinite"
                  path={getConnectionPath(conn.from, conn.to)}
                />
              </circle>
            </g>
          ))}

          {cities.map((city) => {
            const glowId =
              city.profitRate >= 6
                ? 'glowGreen'
                : city.profitRate >= 3
                ? 'glowCyan'
                : city.profitRate >= 0
                ? 'glowGold'
                : 'glowRed';
            const relativeSize = city.size / 10;

            return (
              <g
                key={city.name}
                transform={`translate(${city.x}, ${city.y})`}
                onMouseEnter={() => setHoveredCity(city.name)}
                onMouseLeave={() => setHoveredCity(null)}
                style={{ cursor: 'pointer' }}
              >
                <circle r={relativeSize * 2.5} fill={`url(#${glowId})`} opacity="0.5">
                  <animate
                    attributeName="r"
                    values={`${relativeSize * 2};${relativeSize * 3.5};${relativeSize * 2}`}
                    dur="3s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.6;0.2;0.6"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                </circle>

                <circle
                  r={relativeSize}
                  fill={city.color}
                  stroke="rgba(255,255,255,0.8)"
                  strokeWidth="0.3"
                />

                {hoveredCity === city.name && (
                  <g transform="translate(10, -5)">
                    <rect
                      x="0"
                      y="-12"
                      width="30"
                      height="18"
                      rx="2"
                      fill="rgba(10, 22, 40, 0.95)"
                      stroke="rgba(0, 212, 255, 0.4)"
                      strokeWidth="0.3"
                    />
                    <text
                      x="15"
                      y="-1"
                      textAnchor="middle"
                      fontSize="3"
                      fill="#e0f4ff"
                      fontWeight="bold"
                    >
                      {city.name}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-6 text-xs">
          {cities.slice(0, 5).map((city) => (
            <div
              key={city.name}
              className="flex items-center gap-1.5"
              onMouseEnter={() => setHoveredCity(city.name)}
              onMouseLeave={() => setHoveredCity(null)}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: city.color }}
              />
              <span className="text-dash-text-secondary">{city.name}</span>
              <span
                className={`font-medium ${
                  city.profitRate >= 0 ? 'text-dash-green' : 'text-dash-red'
                }`}
              >
                {formatPercent(city.profitRate)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
