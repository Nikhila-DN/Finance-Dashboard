import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';
import { CATEGORY_COLORS } from '../data/mockData';

export function BalanceLineChart({ data, isDark }) {
  const chartData = [...data].reverse(); // Show oldest to newest

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#e2e8f0" : "#334155"} />
          {/* LABELS ADDED HERE */}
          <XAxis dataKey="date" stroke={isDark ? "#94a3b8" : "#64748b"} fontSize={12} tickMargin={10} />
          <YAxis stroke={isDark ? "#94a3b8" : "#64748b"} fontSize={12} />
          <Tooltip 
            contentStyle={{ backgroundColor: isDark ? '#0f172a' : '#fff', border: '1px solid #334155', borderRadius: '12px' }}
          />
          <Legend verticalAlign="top" height={36}/>
          <Line name="Transaction Amount" type="monotone" dataKey="amount" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SpendingPie({ data, isDark }) {
  const chartData = data.filter(t => t.type === 'expense').reduce((acc, curr) => {
    const existing = acc.find(i => i.name === curr.category);
    if (existing) existing.value += curr.amount;
    else acc.push({ name: curr.category, value: curr.amount });
    return acc;
  }, []);

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie 
            data={chartData} 
            innerRadius={70} 
            outerRadius={90} 
            paddingAngle={8} 
            dataKey="value"
            label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`} // LABELS ON PIE
          >
            {chartData.map((_, index) => (
              <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}