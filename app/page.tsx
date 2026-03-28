'use client';

import { useQuery } from '@tanstack/react-query';
import { Activity, DollarSign, TrendingDown, TrendingUp } from 'lucide-react';

const fetchMetrics = async () => {
  const res = await fetch('/api/metrics');
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
};

export default function Dashboard() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['metrics'],
    queryFn: fetchMetrics,
    refetchInterval: 300000,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading dashboard data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen text-red-600">
        Error loading dashboard. Please refresh.
      </div>
    );
  }

  const metrics = data?.metrics || {};
  const signal = data?.signal || { strength: 'neutral', message: 'Awaiting data...' };

  const getSignalColor = (strength: string) => {
    if (strength === 'bullish') return 'bg-green-100 border-green-500 text-green-800';
    if (strength === 'bearish') return 'bg-red-100 border-red-500 text-red-800';
    return 'bg-yellow-100 border-yellow-500 text-yellow-800';
  };

  const getSignalIcon = (strength: string) => {
    if (strength === 'bullish') return <TrendingUp className="w-6 h-6" />;
    if (strength === 'bearish') return <TrendingDown className="w-6 h-6" />;
    return <Activity className="w-6 h-6" />;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Global Liquidity Dashboard</h1>
          <p className="text-gray-600 mt-1">Real-time macro signals for bond and risk markets</p>
        </div>

        <div className={`mb-6 rounded-lg border-l-4 p-4 ${getSignalColor(signal.strength)}`}>
          <div className="flex items-center gap-3">
            {getSignalIcon(signal.strength)}
            <div>
              <div className="font-semibold">
                Signal: {signal.strength.toUpperCase()}
              </div>
              <div className="text-sm opacity-90">{signal.message}</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-500">NFCI</h3>
              <Activity className="w-4 h-4 text-gray-400" />
            </div>
            <p className="text-2xl font-bold mt-2">{metrics.nfci?.toFixed(2) ?? '—'}</p>
            <p className="text-xs text-gray-500 mt-1">
              {metrics.nfci < 0 ? 'Easing → Risk-on' : 'Tightening → Risk-off'}
            </p>
          </div>

          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-500">SOFR</h3>
              <DollarSign className="w-4 h-4 text-gray-400" />
            </div>
            <p className="text-2xl font-bold mt-2">{metrics.sofr?.toFixed(2) ?? '—'}%</p>
            <p className="text-xs text-gray-500 mt-1">Secured Overnight Financing Rate</p>
          </div>

          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-500">Fed Custody</h3>
              <Activity className="w-4 h-4 text-gray-400" />
            </div>
            <p className="text-2xl font-bold mt-2">${metrics.fedCustody?.toFixed(0) ?? '—'}B</p>
            <p className="text-xs text-gray-500 mt-1">Foreign holdings at Fed</p>
          </div>

          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-500">DXY</h3>
              <DollarSign className="w-4 h-4 text-gray-400" />
            </div>
            <p className="text-2xl font-bold mt-2">{metrics.dxy?.toFixed(2) ?? '—'}</p>
            <p className="text-xs text-gray-500 mt-1">
              {metrics.dxyTrend === 'falling' ? '↓ Weakening → Risk-on' : '↑ Strengthening → Risk-off'}
            </p>
          </div>
        </div>

        <div className="text-center text-xs text-gray-400 mt-12">
          Last updated: {data?.lastUpdated ? new Date(data.lastUpdated).toLocaleString() : '—'}
          <span className="mx-2">•</span>
          Data via FRED API & Treasury Fiscal API
        </div>
      </div>
    </div>
  );
}
