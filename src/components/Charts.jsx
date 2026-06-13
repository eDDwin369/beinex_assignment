import React, { useState, useEffect } from 'react';

// ==========================================
// 1. LINE CHART COMPONENT (Interactive SVG)
// ==========================================
export const LineChart = ({ data, yTicks = [50, 60, 70, 80], color = '#3b82f6', height = 180 }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [tooltip, setTooltip] = useState({ show: false, x: 0, y: 0, value: 0, label: '' });
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setAnimated(false);
    const t = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setAnimated(true);
      });
    });
    return () => cancelAnimationFrame(t);
  }, [data]);

  const paddingX = 40;
  const paddingY = 25;
  const svgWidth = 500;
  const svgHeight = height;

  const scores = data.map((d) => d.score);
  const minScore = Math.min(...yTicks);
  const maxScore = Math.max(...yTicks);
  const scoreRange = maxScore - minScore;

  // Map data to SVG coordinates
  const points = data.map((d, index) => {
    const x = paddingX + (index * (svgWidth - paddingX * 2)) / (data.length - 1);
    const y = svgHeight - paddingY - ((d.score - minScore) * (svgHeight - paddingY * 2)) / scoreRange;
    return { x, y, score: d.score, month: d.month };
  });

  // Create SVG path for the line (using Bezier curve calculation)
  let linePath = '';
  if (points.length > 0) {
    linePath = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const cpX1 = p0.x + (p1.x - p0.x) / 3;
      const cpY1 = p0.y;
      const cpX2 = p0.x + (2 * (p1.x - p0.x)) / 3;
      const cpY2 = p1.y;
      linePath += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${p1.x} ${p1.y}`;
    }
  }

  // Create area path under the line
  const areaPath = points.length > 0 
    ? `${linePath} L ${points[points.length - 1].x} ${svgHeight - paddingY} L ${points[0].x} ${svgHeight - paddingY} Z`
    : '';

  const handleMouseMove = (index, e, point) => {
    setHoveredIndex(index);
    const rect = e.target.getBoundingClientRect();
    const svgEl = e.currentTarget.ownerSVGElement || e.currentTarget;
    const svgRect = svgEl.getBoundingClientRect();
    
    // Position tooltip relative to the point
    setTooltip({
      show: true,
      x: point.x,
      y: point.y - 12,
      value: point.score,
      label: point.month,
    });
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
    setTooltip((prev) => ({ ...prev, show: false }));
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        width="100%"
        height="100%"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <linearGradient id={`lineGrad-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0.00" />
          </linearGradient>
        </defs>

        {/* Horizontal Gridlines & Y-Axis Labels */}
        {yTicks.map((tick, index) => {
          const y = svgHeight - paddingY - ((tick - minScore) * (svgHeight - paddingY * 2)) / scoreRange;
          return (
            <g key={index}>
              <line
                x1={paddingX}
                y1={y}
                x2={svgWidth - paddingX}
                y2={y}
                stroke="#e2e8f0"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <text
                x={paddingX - 10}
                y={y + 4}
                textAnchor="end"
                fill="#94a3b8"
                fontSize="10"
                fontFamily="Inter, sans-serif"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {/* Shaded Area Under Line */}
        {areaPath && (
          <path
            d={areaPath}
            fill={`url(#lineGrad-${color})`}
            opacity={animated ? 1 : 0}
            style={{ transition: 'opacity 1s ease 0.6s' }}
          />
        )}

        {/* Curved Main Line */}
        {linePath && (
          <path
            d={linePath}
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="1000"
            strokeDashoffset={animated ? 0 : 1000}
            style={{ transition: 'stroke-dashoffset 1.4s cubic-bezier(0.4, 0, 0.2, 1)' }}
          />
        )}

        {/* Data points (Interactive Circles) */}
        {points.map((point, index) => (
          <g
            key={index}
            style={{
              opacity: animated ? 1 : 0,
              transform: animated ? 'scale(1)' : 'scale(0)',
              transformOrigin: `${point.x}px ${point.y}px`,
              transition: `opacity 0.4s ease ${index * 0.15 + 0.6}s, transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.15 + 0.6}s`
            }}
          >
            {/* Invisible larger circle for easy hover tracking */}
            <circle
              cx={point.x}
              cy={point.y}
              r="12"
              fill="transparent"
              style={{ cursor: 'pointer' }}
              onMouseMove={(e) => handleMouseMove(index, e, point)}
              onMouseLeave={handleMouseLeave}
            />
            {/* Visible circle marker */}
            <circle
              cx={point.x}
              cy={point.y}
              r={hoveredIndex === index ? 6 : 4}
              fill="#ffffff"
              stroke={color}
              strokeWidth={hoveredIndex === index ? 4 : 2.5}
              style={{ transition: 'r 0.1s ease, stroke-width 0.1s ease', pointerEvents: 'none' }}
            />
          </g>
        ))}

        {/* X-Axis Labels (Months) */}
        {points.map((point, index) => (
          <text
            key={index}
            x={point.x}
            y={svgHeight - 6}
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="10"
            fontFamily="Inter, sans-serif"
          >
            {point.month}
          </text>
        ))}
      </svg>

      {/* Tooltip HTML overlay */}
      {tooltip.show && (
        <div
          className="chart-tooltip"
          style={{
            position: 'absolute',
            left: `${(tooltip.x / svgWidth) * 100}%`,
            top: `${(tooltip.y / svgHeight) * 100}%`,
            transform: 'translate(-50%, -100%)',
            backgroundColor: '#0f172a',
            color: '#ffffff',
            padding: '6px 10px',
            borderRadius: '6px',
            fontSize: '11px',
            fontWeight: '600',
            fontFamily: 'Inter, sans-serif',
            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)',
            pointerEvents: 'none',
            zIndex: 10,
            whiteSpace: 'nowrap',
            animation: 'fadeIn 0.15s ease forwards',
          }}
        >
          <div style={{ color: '#94a3b8', fontSize: '9px', fontWeight: '400', marginBottom: '2px' }}>
            {tooltip.label}
          </div>
          <div>Score: {tooltip.value}%</div>
        </div>
      )}
    </div>
  );
};

// ==========================================
// 2. DONUT CHART COMPONENT (Interactive SVG)
// ==========================================
export const DonutChart = ({ data }) => {
  const [hoveredSlice, setHoveredSlice] = useState(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setAnimated(false);
    const t = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setAnimated(true);
      });
    });
    return () => cancelAnimationFrame(t);
  }, [data]);

  const total = data.reduce((sum, item) => sum + item.value, 0);
  const radius = 55;
  const strokeWidth = 14;
  const circumference = 2 * Math.PI * radius; // ~345.57

  // Calculate percentages and draw values
  let accumulatedPercent = 0;

  // Default display values (showing active hover or top value)
  const activeSlice = hoveredSlice !== null ? data[hoveredSlice] : data[0];

  return (
    <div className="donut-chart-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ position: 'relative', width: '130px', height: '130px' }}>
        <svg
          width="130"
          height="130"
          viewBox="0 0 130 130"
          style={{ transform: 'rotate(-90deg)', overflow: 'visible' }}
        >
          {data.map((slice, index) => {
            const percentage = slice.value / total;
            const strokeLength = percentage * circumference;
            const strokeOffset = circumference - (accumulatedPercent * circumference);
            accumulatedPercent += percentage;

            const isHovered = hoveredSlice === index;

            return (
              <circle
                key={index}
                cx="65"
                cy="65"
                r={radius}
                fill="transparent"
                stroke={slice.color}
                strokeWidth={isHovered ? strokeWidth + 3 : strokeWidth}
                strokeDasharray={`${strokeLength} ${circumference}`}
                strokeDashoffset={animated ? strokeOffset : circumference}
                strokeLinecap="round"
                onMouseEnter={() => setHoveredSlice(index)}
                onMouseLeave={() => setHoveredSlice(null)}
                style={{
                  transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1), stroke-width 0.2s ease, filter 0.2s ease',
                  cursor: 'pointer',
                  filter: isHovered ? 'drop-shadow(0px 2px 4px rgba(0,0,0,0.15))' : 'none',
                }}
              />
            );
          })}
        </svg>

        {/* Center content */}
        <div
          className="donut-center"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            fontFamily: 'Inter, sans-serif',
            pointerEvents: 'none',
            opacity: animated ? 1 : 0,
            transition: 'opacity 0.8s ease 0.4s',
          }}
        >
          <div style={{ fontSize: '10px', color: '#94a3b8', textTransform: 'uppercase', tracking: '0.5px' }}>
            {activeSlice.label}
          </div>
          <div style={{ fontSize: '20px', fontWeight: '700', color: '#0f172a', marginTop: '-2px' }}>
            {activeSlice.value}%
          </div>
        </div>
      </div>

      {/* Legend below donut */}
      <div
        className="donut-legend-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '8px 16px',
          marginTop: '16px',
          width: '100%',
        }}
      >
        {data.map((slice, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: '11px',
              color: '#475569',
              cursor: 'pointer',
              fontWeight: hoveredSlice === index ? '600' : '400',
              transition: 'font-weight 0.15s ease',
            }}
            onMouseEnter={() => setHoveredSlice(index)}
            onMouseLeave={() => setHoveredSlice(null)}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: slice.color,
                display: 'inline-block',
                marginRight: '6px',
              }}
            />
            <span>{slice.label} {slice.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 3. BAR CHART COMPONENT (HTML Flexbox Columns)
// ==========================================
export const BarChart = ({ data, color = '#3b82f6' }) => {
  const [hoveredBar, setHoveredBar] = useState(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setAnimated(false);
    const t = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setAnimated(true);
      });
    });
    return () => cancelAnimationFrame(t);
  }, [data]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          flex: 1,
          alignItems: 'flex-end',
          justifyContent: 'space-around',
          borderBottom: '1px solid #e2e8f0',
          position: 'relative',
          paddingBottom: '8px',
          paddingLeft: '32px', // Space for Y axis
        }}
      >
        {/* Y Axis Gridlines & Ticks */}
        {[0, 25, 50, 75, 100].map((tick) => (
          <div
            key={tick}
            style={{
              position: 'absolute',
              left: 0,
              bottom: `calc(${tick}% + 8px)`,
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              pointerEvents: 'none',
            }}
          >
            <span
              style={{
                fontSize: '9px',
                color: '#94a3b8',
                width: '24px',
                textAlign: 'right',
                position: 'absolute',
                left: '2px',
              }}
            >
              {tick}
            </span>
            <div
              style={{
                flex: 1,
                borderTop: '1px dashed #f1f5f9',
                marginLeft: '30px',
                width: 'calc(100% - 30px)',
              }}
            />
          </div>
        ))}

        {/* Bars */}
        {data.map((bar, index) => {
          const isHovered = hoveredBar === index;
          return (
            <div
              key={index}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                width: '32px',
                height: animated ? `${bar.score}%` : '0%',
                zIndex: 2,
                position: 'relative',
                cursor: 'pointer',
                transition: `height 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.1}s`,
              }}
              onMouseEnter={() => setHoveredBar(index)}
              onMouseLeave={() => setHoveredBar(null)}
            >
              {/* Tooltip indicator */}
              {isHovered && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-36px',
                    backgroundColor: '#0f172a',
                    color: '#ffffff',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '10px',
                    fontWeight: '600',
                    zIndex: 10,
                    whiteSpace: 'nowrap',
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                  }}
                >
                  {bar.name}: {bar.score}%
                </div>
              )}

              {/* Bar Column */}
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundColor: color,
                  borderTopLeftRadius: '6px',
                  borderTopRightRadius: '6px',
                  transition: 'opacity 0.2s ease, transform 0.2s ease',
                  opacity: isHovered ? 0.9 : 0.75,
                  transform: isHovered ? 'scaleX(1.08)' : 'none',
                }}
              />
            </div>
          );
        })}
      </div>

      {/* X Axis labels */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-around',
          paddingTop: '8px',
          paddingLeft: '32px',
        }}
      >
        {data.map((bar, index) => (
          <div
            key={index}
            style={{
              width: '32px',
              textAlign: 'center',
              fontSize: '10px',
              color: '#94a3b8',
              fontWeight: '500',
            }}
          >
            {bar.initials}
          </div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 4. RADAR CHART COMPONENT (SVG Pentagonal)
// ==========================================
export const RadarChart = ({ data, radius = 50, size = 135 }) => {
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setAnimated(false);
    const t = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setAnimated(true);
      });
    });
    return () => cancelAnimationFrame(t);
  }, [data]);

  const center = size / 2;
  const numAxes = data.length;

  // Angles for each axis: 0 is top (-90 degrees), proceeding clockwise
  const getAngle = (i) => {
    return i * (2 * Math.PI / numAxes) - Math.PI / 2;
  };

  // Convert value to coordinate
  const getCoordinates = (value, i) => {
    const angle = getAngle(i);
    const r = radius * (value / 100);
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y };
  };

  // Levels for background grid pentagons
  const levels = [20, 40, 60, 80, 100];

  // Radar web coordinates string for data
  const dataPoints = data.map((d, i) => getCoordinates(d.value, i));
  const dataPolygonString = dataPoints.map(p => `${p.x},${p.y}`).join(' ');

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Inter, sans-serif',
        position: 'relative',
      }}
    >
      <svg
        width={size + 60}
        height={size + 40}
        viewBox={`0 0 ${size + 60} ${size + 40}`}
        style={{ overflow: 'visible' }}
      >
        <g transform="translate(30, 20)">
          {/* Background Concentric pentagons */}
          {levels.map((level) => {
            const levelPoints = data.map((_, i) => getCoordinates(level, i));
            const levelPointsString = levelPoints.map(p => `${p.x},${p.y}`).join(' ');
            return (
              <polygon
                key={level}
                points={levelPointsString}
                fill="none"
                stroke="#f1f5f9"
                strokeWidth="1"
              />
            );
          })}

          {/* Grid lines (Axes) */}
          {data.map((_, i) => {
            const outerPoint = getCoordinates(100, i);
            return (
              <line
                key={i}
                x1={center}
                y1={center}
                x2={outerPoint.x}
                y2={outerPoint.y}
                stroke="#f1f5f9"
                strokeWidth="1"
              />
            );
          })}

          {/* Shaded Area polygon for team values */}
          <polygon
            points={dataPolygonString}
            fill="rgba(59, 130, 246, 0.12)"
            stroke="#3b82f6"
            strokeWidth="2"
            style={{
              transform: animated ? 'scale(1)' : 'scale(0)',
              transformOrigin: `${center}px ${center}px`,
              transition: 'transform 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          />

          {/* Value markers (dots) */}
          {dataPoints.map((point, i) => {
            const isHovered = hoveredPoint === i;
            return (
              <g
                key={i}
                style={{
                  transform: animated ? 'scale(1)' : 'scale(0)',
                  transformOrigin: `${center}px ${center}px`,
                  transition: `transform 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 0.05}s`,
                }}
              >
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="10"
                  fill="transparent"
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => setHoveredPoint(i)}
                  onMouseLeave={() => setHoveredPoint(null)}
                />
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={isHovered ? 4.5 : 3}
                  fill="#ffffff"
                  stroke="#3b82f6"
                  strokeWidth={isHovered ? 3 : 2}
                  style={{ transition: 'all 0.15s ease', pointerEvents: 'none' }}
                />
              </g>
            );
          })}

          {/* Labels for each axis outside the pentagon */}
          {data.map((d, i) => {
            const labelDist = 100 + 15; // slightly beyond grid radius
            const labelCoord = getCoordinates(labelDist, i);
            
            // Adjust alignments
            let textAnchor = 'middle';
            let dy = '0.35em';

            const angle = getAngle(i);
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);

            if (cos > 0.1) textAnchor = 'start';
            else if (cos < -0.1) textAnchor = 'end';

            if (sin > 0.8) dy = '0.8em';
            else if (sin < -0.8) dy = '-0.1em';

            return (
              <text
                key={i}
                x={labelCoord.x}
                y={labelCoord.y}
                dy={dy}
                textAnchor={textAnchor}
                fill="#94a3b8"
                fontSize="9"
                fontWeight="500"
              >
                {d.subject}
              </text>
            );
          })}
        </g>
      </svg>

      {/* Radar interactive score overlay */}
      {hoveredPoint !== null && (
        <div
          style={{
            position: 'absolute',
            bottom: '0',
            backgroundColor: '#0f172a',
            color: '#ffffff',
            padding: '3px 7px',
            borderRadius: '4px',
            fontSize: '10px',
            fontWeight: '600',
            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
            zIndex: 10,
            pointerEvents: 'none',
          }}
        >
          {data[hoveredPoint].subject}: {data[hoveredPoint].value}%
        </div>
      )}
    </div>
  );
};
