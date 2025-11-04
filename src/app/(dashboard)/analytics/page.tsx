"use client";

import React from 'react';
import { textData } from '@/data/text';
import StatsCard from '@/components/ui/stats-card';
import {
  Users,
  UserCheck,
  Clock,
  BarChart3,
  TrendingUp
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend
} from 'recharts';

// Mock data for charts
const engagementData = [
  { name: 'Daily Users', value: 2000 },
  { name: 'Weekly Users', value: 4000 },
  { name: 'Monthly Users', value: 6000 },
  { name: 'Retention Rate', value: 3000 }
];

const healthTrendsData = [
  { name: 'Dysmenorrhea', value: 30.7, color: '#8B5CF6' },
  { name: 'Amenorrhea', value: 23.6, color: '#06B6D4' },
  { name: 'Menorrhagia', value: 19.9, color: '#F59E0B' },
  { name: 'Premenstrual Syndrome', value: 15.8, color: '#10B981' },
  { name: 'Irregular Menstrual Cycles', value: 9.9, color: '#EF4444' }
];

const usageData = [
  { day: 'Monday', activeUsers: 1250, appointmentsBooked: 200 },
  { day: 'Tuesday', activeUsers: 1100, appointmentsBooked: 180 },
  { day: 'Wednesday', activeUsers: 950, appointmentsBooked: 160 },
  { day: 'Thursday', activeUsers: 1150, appointmentsBooked: 190 },
  { day: 'Friday', activeUsers: 750, appointmentsBooked: 140 },
  { day: 'Saturday', activeUsers: 100, appointmentsBooked: 50 },
  { day: 'Sunday', activeUsers: 80, appointmentsBooked: 40 }
];

const AnalyticsPage: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="No of Users"
          value="12K"
          subtitle="Total Users"
          icon={Users}
        />
        <StatsCard
          title={textData.stats.approved}
          value="8"
          subtitle="71.1% approval rate"
          variant="success"
        />
        <StatsCard
          title={textData.stats.pending}
          value="4"
          subtitle="Pending approval"
          variant="warning"
          icon={Clock}
        />
        <StatsCard
          title={textData.stats.totalPatients}
          value="678"
          subtitle="Among all doctors"
          icon={UserCheck}
        />
      </div>

      {/* Analytics Content */}
      <div className="space-y-4 border rounded-lg p-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{textData.analytics.title}</h1>
          <p className="text-muted-foreground">{textData.analytics.subtitle}</p>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Engagement Chart */}
          <div className="bg-card border rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">{textData.analytics.engagement}</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis />
                <Bar dataKey="value" fill="#EF4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Health Trends Chart */}
          <div className="bg-card border rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">{textData.analytics.healthTrends}</h3>
            <div className="flex items-center justify-between">
              <ResponsiveContainer width="60%" height={300}>
                <PieChart>
                  <Pie
                    data={healthTrendsData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {healthTrendsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2">
                {healthTrendsData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-muted-foreground">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Usage Data Chart */}
        <div className="bg-card border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">{textData.analytics.usageData}</h3>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={usageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Legend />
              <Line
                type="monotone"
                dataKey="activeUsers"
                stroke="#3B82F6"
                strokeWidth={2}
                name={textData.analytics.activeUsers}
              />
              <Line
                type="monotone"
                dataKey="appointmentsBooked"
                stroke="#EF4444"
                strokeWidth={2}
                name={textData.analytics.appointmentsBooked}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
