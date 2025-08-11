import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PatientFlowChart = ({ className = '' }) => {
  const [chartType, setChartType] = useState('flow');
  const [timeRange, setTimeRange] = useState('today');

  const patientFlowData = [
    { time: '06:00', inflow: 5, outflow: 2, queue: 3 },
    { time: '08:00', inflow: 25, outflow: 8, queue: 20 },
    { time: '10:00', inflow: 45, outflow: 35, queue: 30 },
    { time: '12:00', inflow: 35, outflow: 40, queue: 25 },
    { time: '14:00', inflow: 40, outflow: 45, queue: 20 },
    { time: '16:00', inflow: 30, outflow: 35, queue: 15 },
    { time: '18:00', inflow: 15, outflow: 25, queue: 5 },
    { time: '20:00', inflow: 8, outflow: 12, queue: 1 }
  ];

  const departmentVolumeData = [
    { department: 'Emergency', volume: 145, target: 120 },
    { department: 'Cardiology', volume: 89, target: 100 },
    { department: 'Orthopedics', volume: 67, target: 80 },
    { department: 'Neurology', volume: 45, target: 60 },
    { department: 'Pediatrics', volume: 78, target: 70 }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 medical-shadow">
          <p className="font-semibold text-text-primary mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {entry?.name}: {entry?.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className={`bg-surface rounded-lg p-6 medical-shadow ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">Patient Flow Analytics</h3>
        <div className="flex items-center space-x-2">
          <div className="flex bg-muted rounded-lg p-1">
            <button
              onClick={() => setChartType('flow')}
              className={`px-3 py-1 rounded-md text-sm font-medium medical-transition ${
                chartType === 'flow' ?'bg-surface text-text-primary medical-shadow' :'text-text-secondary hover:text-text-primary'
              }`}
            >
              Flow
            </button>
            <button
              onClick={() => setChartType('volume')}
              className={`px-3 py-1 rounded-md text-sm font-medium medical-transition ${
                chartType === 'volume' ?'bg-surface text-text-primary medical-shadow' :'text-text-secondary hover:text-text-primary'
              }`}
            >
              Volume
            </button>
          </div>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e?.target?.value)}
            className="text-sm border border-border rounded-lg px-3 py-1 bg-input"
          >
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>
          <Button variant="outline" size="sm" iconName="Download">
            Export
          </Button>
        </div>
      </div>
      <div className="h-80 w-full">
        {chartType === 'flow' ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={patientFlowData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="time" 
                stroke="var(--color-text-secondary)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-text-secondary)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="inflow" 
                stroke="var(--color-success)" 
                strokeWidth={2}
                name="Patient Inflow"
                dot={{ fill: 'var(--color-success)', strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="outflow" 
                stroke="var(--color-primary)" 
                strokeWidth={2}
                name="Patient Outflow"
                dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="queue" 
                stroke="var(--color-warning)" 
                strokeWidth={2}
                name="Queue Length"
                dot={{ fill: 'var(--color-warning)', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={departmentVolumeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="department" 
                stroke="var(--color-text-secondary)"
                fontSize={12}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                stroke="var(--color-text-secondary)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="volume" 
                fill="var(--color-primary)" 
                name="Current Volume"
                radius={[4, 4, 0, 0]}
              />
              <Bar 
                dataKey="target" 
                fill="var(--color-muted)" 
                name="Target Volume"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="text-center p-3 bg-success/10 rounded-lg">
          <div className="flex items-center justify-center space-x-2 mb-1">
            <Icon name="TrendingUp" size={16} className="text-success" />
            <span className="text-sm font-medium text-success">Peak Hour</span>
          </div>
          <p className="text-lg font-bold text-text-primary">10:00 AM</p>
          <p className="text-xs text-text-secondary">45 patients/hour</p>
        </div>
        <div className="text-center p-3 bg-primary/10 rounded-lg">
          <div className="flex items-center justify-center space-x-2 mb-1">
            <Icon name="Clock" size={16} className="text-primary" />
            <span className="text-sm font-medium text-primary">Avg Processing</span>
          </div>
          <p className="text-lg font-bold text-text-primary">22 min</p>
          <p className="text-xs text-text-secondary">per patient</p>
        </div>
        <div className="text-center p-3 bg-warning/10 rounded-lg">
          <div className="flex items-center justify-center space-x-2 mb-1">
            <Icon name="Users" size={16} className="text-warning" />
            <span className="text-sm font-medium text-warning">Current Queue</span>
          </div>
          <p className="text-lg font-bold text-text-primary">127</p>
          <p className="text-xs text-text-secondary">total patients</p>
        </div>
      </div>
    </div>
  );
};

export default PatientFlowChart;