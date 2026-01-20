import { GraduationCap, ArrowLeft, BarChart3, TrendingUp, DollarSign, Activity, Download } from 'lucide-react';

interface AdminLLMMonitoringProps {
  onBack: () => void;
}

export function AdminLLMMonitoring({ onBack }: AdminLLMMonitoringProps) {
  // Mock data
  const stats = {
    totalCalls: 3847,
    totalTokens: 12547893,
    totalCost: 284.50,
    avgResponseTime: 2.3,
    successRate: 98.7
  };

  const dailyUsage = [
    { date: 'Jan 1', calls: 143, tokens: 456789, cost: 10.23 },
    { date: 'Jan 2', calls: 167, tokens: 523456, cost: 11.87 },
    { date: 'Jan 3', calls: 198, tokens: 612345, cost: 13.92 },
    { date: 'Jan 4', calls: 152, tokens: 489234, cost: 10.98 },
    { date: 'Jan 5', calls: 189, tokens: 598234, cost: 13.45 },
    { date: 'Jan 6', calls: 176, tokens: 556789, cost: 12.56 },
    { date: 'Jan 7', calls: 201, tokens: 634567, cost: 14.32 }
  ];

  const recentCalls = [
    { id: 1, timestamp: '2025-01-07 14:23:45', user: 'Ali Rezaei (e9412301)', activity: 'Session Planning', tokens: 3247, cost: 0.073, duration: '2.1s', status: 'Success' },
    { id: 2, timestamp: '2025-01-07 14:20:12', user: 'Sarah Johnson (e9412302)', activity: 'Session Progress Update', tokens: 2891, cost: 0.065, duration: '1.9s', status: 'Success' },
    { id: 3, timestamp: '2025-01-07 14:15:33', user: 'Michael Chen (e9412303)', activity: 'Session Report', tokens: 4123, cost: 0.093, duration: '2.8s', status: 'Success' },
    { id: 4, timestamp: '2025-01-07 14:10:56', user: 'Emma Wilson (e9412304)', activity: 'Session Planning', tokens: 3056, cost: 0.069, duration: '2.0s', status: 'Success' },
    { id: 5, timestamp: '2025-01-07 14:05:21', user: 'David Lee (e9412305)', activity: 'Session Progress Update', tokens: 2734, cost: 0.062, duration: '1.8s', status: 'Success' }
  ];

  const modelBreakdown = [
    { model: 'Claude 3.5 Sonnet', calls: 3205, percentage: 83.3, cost: 237.12 },
    { model: 'Claude 3 Opus', calls: 456, percentage: 11.9, cost: 38.76 },
    { model: 'Claude 3 Haiku', calls: 186, percentage: 4.8, cost: 8.62 }
  ];

  const exportData = () => {
    alert('Usage data would be exported to CSV here');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900">LLM Usage & Cost Monitoring</h1>
              <p className="text-sm text-gray-600">Victoria University - Admin</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={exportData}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Export Data</span>
            </button>
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        {/* Key Metrics */}
        <div className="mb-8">
          <h2 className="text-gray-900 mb-4">30-Day Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                <p className="text-sm text-gray-600">Total API Calls</p>
              </div>
              <p className="text-3xl text-gray-900">{stats.totalCalls.toLocaleString()}</p>
              <p className="text-xs text-green-600 mt-1">↑ 12% from last period</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-purple-600" />
                <p className="text-sm text-gray-600">Total Tokens</p>
              </div>
              <p className="text-3xl text-gray-900">{(stats.totalTokens / 1000000).toFixed(1)}M</p>
              <p className="text-xs text-green-600 mt-1">↑ 8% from last period</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-orange-600" />
                <p className="text-sm text-gray-600">Total Cost</p>
              </div>
              <p className="text-3xl text-gray-900">${stats.totalCost.toFixed(2)}</p>
              <p className="text-xs text-green-600 mt-1">↓ 3% from last period</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-green-600" />
                <p className="text-sm text-gray-600">Avg Response</p>
              </div>
              <p className="text-3xl text-gray-900">{stats.avgResponseTime}s</p>
              <p className="text-xs text-green-600 mt-1">↓ 5% from last period</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="w-5 h-5 text-indigo-600" />
                <p className="text-sm text-gray-600">Success Rate</p>
              </div>
              <p className="text-3xl text-gray-900">{stats.successRate}%</p>
              <p className="text-xs text-green-600 mt-1">↑ 0.3% from last period</p>
            </div>
          </div>
        </div>

        {/* Daily Usage Chart */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
          <h3 className="text-gray-900 mb-4">Daily Usage Trend (Last 7 Days)</h3>
          <div className="space-y-3">
            {dailyUsage.map((day, index) => {
              const maxCalls = Math.max(...dailyUsage.map(d => d.calls));
              const percentage = (day.calls / maxCalls) * 100;
              return (
                <div key={index}>
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm text-gray-700">{day.date}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-600">{day.calls} calls</span>
                      <span className="text-gray-600">{(day.tokens / 1000).toFixed(0)}K tokens</span>
                      <span className="text-orange-600">${day.cost.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Model Breakdown */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
          <h3 className="text-gray-900 mb-4">Model Usage Breakdown</h3>
          <div className="space-y-4">
            {modelBreakdown.map((model, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-900">{model.model}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-600">{model.calls.toLocaleString()} calls</span>
                      <span className="text-gray-600">{model.percentage}%</span>
                      <span className="text-orange-600">${model.cost.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        index === 0 ? 'bg-blue-600' :
                        index === 1 ? 'bg-purple-600' :
                        'bg-green-600'
                      }`}
                      style={{ width: `${model.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent API Calls */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-gray-900">Recent API Calls</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">Timestamp</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">User</th>
                  <th className="px-6 py-3 text-left text-xs text-gray-600">Activity</th>
                  <th className="px-6 py-3 text-right text-xs text-gray-600">Tokens</th>
                  <th className="px-6 py-3 text-right text-xs text-gray-600">Cost</th>
                  <th className="px-6 py-3 text-right text-xs text-gray-600">Duration</th>
                  <th className="px-6 py-3 text-center text-xs text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentCalls.map((call) => (
                  <tr key={call.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-600">{call.timestamp}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{call.user}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{call.activity}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 text-right">{call.tokens.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm text-orange-600 text-right">${call.cost.toFixed(3)}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 text-right">{call.duration}</td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center px-2 py-1 bg-green-50 text-green-700 text-xs rounded-full">
                        {call.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
