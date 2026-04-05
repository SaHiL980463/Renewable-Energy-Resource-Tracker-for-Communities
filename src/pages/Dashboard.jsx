import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Battery, Zap, Sun, Wind } from 'lucide-react';

const mockData = [
  { name: 'Mon', generation: 4000, usage: 2400 },
  { name: 'Tue', generation: 3000, usage: 1398 },
  { name: 'Wed', generation: 2000, usage: 9800 },
  { name: 'Thu', generation: 2780, usage: 3908 },
  { name: 'Fri', generation: 1890, usage: 4800 },
  { name: 'Sat', generation: 2390, usage: 3800 },
  { name: 'Sun', generation: 3490, usage: 4300 },
];

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem('eco_user');
    if (data) {
      setUser(JSON.parse(data));
    } else {
      setUser({ id: 'Guest User', role: 'viewer' });
    }
  }, []);

  return (
    <div className="container animate-fade-in">
      <h1 className="page-title">Community Energy Dashboard</h1>
      <p className="subtitle">Welcome back, {user?.id} ({user?.role.replace('_', ' ')})</p>

      <div className="grid grid-3">
        <div className="glass-panel delay-100 flex" style={{ flexDirection: 'column', gap: '12px' }}>
          <div className="flex-between">
            <h3 style={{ color: 'var(--text-muted)' }}>Total Generation</h3>
            <Zap color="var(--primary-color)" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '700' }}>19,550 kWh</div>
          <div className="badge badge-green" style={{ alignSelf: 'flex-start' }}>+12% this week</div>
        </div>
        
        <div className="glass-panel delay-200 flex" style={{ flexDirection: 'column', gap: '12px' }}>
          <div className="flex-between">
            <h3 style={{ color: 'var(--text-muted)' }}>Total Usage</h3>
            <Activity color="#60a5fa" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '700' }}>14,320 kWh</div>
          <div className="badge badge-blue" style={{ alignSelf: 'flex-start' }}>-5% this week</div>
        </div>

        <div className="glass-panel delay-300 flex" style={{ flexDirection: 'column', gap: '12px' }}>
          <div className="flex-between">
            <h3 style={{ color: 'var(--text-muted)' }}>Grid Storage</h3>
            <Battery color="#fbbf24" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '700' }}>85% Capacity</div>
          <div className="badge badge-yellow" style={{ alignSelf: 'flex-start' }}>Optimal levels</div>
        </div>
      </div>

      <div className="glass-panel delay-400" style={{ marginTop: '24px' }}>
        <h2 style={{ marginBottom: '24px' }}>Generation vs Usage</h2>
        <div style={{ height: '400px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" />
              <XAxis dataKey="name" stroke="var(--text-muted)" />
              <YAxis stroke="var(--text-muted)" />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--navbar-bg)', border: '1px solid var(--card-border)', borderRadius: '8px' }}
                itemStyle={{ color: 'var(--text-main)' }}
              />
              <Line type="monotone" dataKey="generation" stroke="var(--primary-color)" strokeWidth={3} activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="usage" stroke="#60a5fa" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
