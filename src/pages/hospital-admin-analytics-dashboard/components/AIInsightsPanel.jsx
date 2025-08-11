import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AIInsightsPanel = ({ className = '' }) => {
  const [insights, setInsights] = useState([]);
  const [selectedInsight, setSelectedInsight] = useState(null);

  useEffect(() => {
    // Mock AI insights data
    const mockInsights = [
      {
        id: 1,
        type: 'optimization',
        priority: 'high',
        title: 'Staffing Optimization Opportunity',
        description: `AI analysis suggests adding 2 nurses to Cardiology department during 10-12 AM peak hours could reduce average wait time by 35%.`,
        impact: 'Reduce wait time by 8 minutes',
        confidence: 92,
        action: 'Schedule additional staff',
        timestamp: new Date(Date.now() - 300000),
        metrics: {
          currentWait: '23 min',
          projectedWait: '15 min',
          patientSatisfaction: '+0.8 points'
        }
      },
      {
        id: 2,
        type: 'prediction',
        priority: 'medium',
        title: 'Peak Hour Forecast Alert',
        description: `Predictive model indicates 40% higher patient volume expected tomorrow 2-4 PM due to weather patterns and historical data.`,
        impact: 'Prepare for 60+ additional patients',
        confidence: 87,
        action: 'Adjust staffing schedule',
        timestamp: new Date(Date.now() - 600000),
        metrics: {
          expectedVolume: '+40%',
          recommendedStaff: '+3 doctors',
          resourceAllocation: 'Emergency backup'
        }
      },
      {
        id: 3,
        type: 'efficiency',
        priority: 'low',
        title: 'Equipment Utilization Insight',
        description: `MRI machine in Radiology shows 65% utilization. Optimizing appointment slots could increase efficiency to 85%.`,
        impact: 'Increase revenue by $12,000/month',
        confidence: 78,
        action: 'Optimize scheduling',
        timestamp: new Date(Date.now() - 900000),
        metrics: {
          currentUtilization: '65%',
          targetUtilization: '85%',
          revenueIncrease: '$12,000'
        }
      },
      {
        id: 4,
        type: 'alert',
        priority: 'high',
        title: 'Bottleneck Detection',
        description: `Lab processing times have increased by 25% over the past week. Potential equipment maintenance or staffing issue detected.`,
        impact: 'Affecting 15+ departments',
        confidence: 95,
        action: 'Investigate immediately',
        timestamp: new Date(Date.now() - 1200000),
        metrics: {
          processingDelay: '+25%',
          affectedTests: '180/day',
          patientImpact: '15 departments'
        }
      }
    ];
    setInsights(mockInsights);
  }, []);

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'text-error bg-error/10 border-error/20',
      medium: 'text-warning bg-warning/10 border-warning/20',
      low: 'text-primary bg-primary/10 border-primary/20'
    };
    return colors?.[priority] || colors?.low;
  };

  const getTypeIcon = (type) => {
    const icons = {
      optimization: 'Zap',
      prediction: 'TrendingUp',
      efficiency: 'Target',
      alert: 'AlertTriangle'
    };
    return icons?.[type] || 'Info';
  };

  const handleInsightAction = (insight) => {
    console.log(`Executing action for insight: ${insight?.title}`);
    // Simulate action execution
  };

  const formatTimeAgo = (timestamp) => {
    const minutes = Math.floor((Date.now() - timestamp?.getTime()) / 60000);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <div className={`bg-surface rounded-lg p-6 medical-shadow ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Icon name="Brain" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text-primary">AI Insights</h3>
            <p className="text-sm text-text-secondary">Powered by machine learning</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 px-2 py-1 bg-success/10 rounded-full">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse-gentle"></div>
            <span className="text-xs font-medium text-success">Live Analysis</span>
          </div>
          <Button variant="outline" size="sm" iconName="Settings">
            Configure
          </Button>
        </div>
      </div>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {insights?.map((insight) => (
          <div
            key={insight?.id}
            className={`p-4 border rounded-lg medical-transition hover:medical-shadow cursor-pointer ${getPriorityColor(insight?.priority)}`}
            onClick={() => setSelectedInsight(selectedInsight?.id === insight?.id ? null : insight)}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3 flex-1">
                <Icon name={getTypeIcon(insight?.type)} size={20} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-semibold text-text-primary">{insight?.title}</h4>
                    <span className="text-xs px-2 py-1 bg-surface rounded-full">
                      {insight?.confidence}% confidence
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary mb-2 line-clamp-2">
                    {insight?.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-success">
                      {insight?.impact}
                    </span>
                    <span className="text-xs text-text-secondary">
                      {formatTimeAgo(insight?.timestamp)}
                    </span>
                  </div>
                </div>
              </div>
              <Icon 
                name={selectedInsight?.id === insight?.id ? 'ChevronUp' : 'ChevronDown'} 
                size={16} 
                className="text-text-secondary ml-2" 
              />
            </div>

            {selectedInsight?.id === insight?.id && (
              <div className="mt-4 pt-4 border-t border-border/50">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  {Object.entries(insight?.metrics)?.map(([key, value]) => (
                    <div key={key} className="text-center p-2 bg-surface/50 rounded">
                      <p className="text-xs text-text-secondary capitalize">
                        {key?.replace(/([A-Z])/g, ' $1')?.trim()}
                      </p>
                      <p className="font-semibold text-text-primary">{value}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name="Lightbulb" size={14} className="text-warning" />
                    <span className="text-sm font-medium text-text-primary">
                      Recommended Action: {insight?.action}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleInsightAction(insight)}
                    >
                      Implement
                    </Button>
                    <Button variant="ghost" size="sm" iconName="X">
                      Dismiss
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-error rounded-full"></div>
              <span className="text-text-secondary">High Priority</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded-full"></div>
              <span className="text-text-secondary">Medium Priority</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span className="text-text-secondary">Low Priority</span>
            </div>
          </div>
          <Button variant="ghost" size="sm" iconName="RefreshCw">
            Refresh Analysis
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AIInsightsPanel;