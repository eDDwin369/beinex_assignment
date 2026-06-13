import React from 'react';
import * as Icons from 'lucide-react';

export const StatsCard = ({ title, value, trend, trendType, color = 'blue' }) => {
  // Map titles/colors to specific icons and visual profiles
  let IconComponent = Icons.TrendingUp;
  let bgIconClass = 'stats-icon-blue';
  
  const lowerTitle = title.toLowerCase();
  
  if (lowerTitle.includes('employee') || lowerTitle.includes('member')) {
    IconComponent = Icons.Users;
    bgIconClass = 'stats-icon-blue';
  } else if (lowerTitle.includes('score') || lowerTitle.includes('performance')) {
    if (color === 'yellow') {
      IconComponent = Icons.TrendingUp;
      bgIconClass = 'stats-icon-yellow';
    } else {
      IconComponent = Icons.TrendingUp;
      bgIconClass = 'stats-icon-blue';
    }
  } else if (lowerTitle.includes('leave')) {
    IconComponent = Icons.Calendar;
    bgIconClass = 'stats-icon-purple';
  } else if (lowerTitle.includes('position')) {
    IconComponent = Icons.Briefcase;
    bgIconClass = 'stats-icon-green';
  } else if (lowerTitle.includes('kpi')) {
    IconComponent = Icons.Percent;
    bgIconClass = 'stats-icon-purple';
  } else if (lowerTitle.includes('review')) {
    IconComponent = Icons.Clock;
    bgIconClass = 'stats-icon-yellow';
  } else if (lowerTitle.includes('goal')) {
    IconComponent = Icons.Compass;
    bgIconClass = 'stats-icon-purple';
  }

  const isUp = trendType === 'up';
  const isDown = trendType === 'down';
  
  const trendColorClass = isUp ? 'trend-up' : isDown ? 'trend-down' : 'trend-neutral';

  return (
    <div className="stats-card">
      <div className="stats-card-header">
        <div className="stats-card-meta">
          <span className="stats-card-title">{title}</span>
          <span className="stats-card-value">{value}</span>
        </div>
        <div className={`stats-card-icon-wrapper ${bgIconClass}`}>
          <IconComponent size={18} />
        </div>
      </div>
      
      <div className="stats-card-footer">
        <span className={`stats-card-trend ${trendColorClass}`}>
          {isUp && '▲ '}
          {isDown && '▼ '}
          {trend}
        </span>
      </div>
    </div>
  );
};
