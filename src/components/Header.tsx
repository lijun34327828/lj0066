import { useEffect, useState } from 'react';
import { Globe, Activity, Clock } from 'lucide-react';
import PeriodSwitcher from './PeriodSwitcher';

export default function Header() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  };

  return (
    <header className="relative h-20 flex items-center justify-between px-8 border-b border-dash-border/50">
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-dash-cyan/50 to-transparent" />

      <div className="flex items-center gap-4">
        <div className="relative">
          <Globe className="w-10 h-10 text-dash-cyan animate-pulse-slow" />
          <div className="absolute inset-0 w-10 h-10 bg-dash-cyan/20 rounded-full blur-lg" />
        </div>
        <div>
          <p className="text-xs text-dash-text-secondary tracking-widest">8826 数据聚合 / 3826 可视化展示</p>
          <h1 className="text-2xl font-bold title-gradient font-digital tracking-wider">
            私人资产全景监控大屏
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2 text-dash-text-secondary">
          <Activity className="w-4 h-4 text-dash-green animate-pulse" />
          <span className="text-sm">数据实时同步中</span>
        </div>

        <PeriodSwitcher />

        <div className="flex items-center gap-2 text-dash-cyan">
          <Clock className="w-4 h-4" />
          <span className="font-digital text-sm tracking-wider">{formatDate(currentTime)}</span>
        </div>
      </div>
    </header>
  );
}
