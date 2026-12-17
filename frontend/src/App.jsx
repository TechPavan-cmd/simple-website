
import React, { useEffect, useState } from 'react';
import {
  LayoutDashboard, Server, Cpu, MemoryStick,
  HardDrive, Activity, Database, Globe,
  GitBranch, ShieldCheck, RefreshCw,
  Clock, CheckCircle2, AlertCircle
} from 'lucide-react';

function App() {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState('--');

  async function fetchMetrics() {
    try {
      const response = await fetch('/devops-dashboard/api/metrics');
      if (!response.ok) throw new Error('API unavailable');

      const data = await response.json();
      setMetrics(data);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (error) {
      setMetrics(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMetrics();
    const timer = setInterval(fetchMetrics, 10000);
    return () => clearInterval(timer);
  }, []);

  const cards = [
    { name: 'CPU Usage', value: metrics ? `${metrics.cpu}%` : '--', icon: Cpu },
    { name: 'Memory Usage', value: metrics ? `${metrics.memory}%` : '--', icon: MemoryStick },
    { name: 'Disk Usage', value: metrics ? `${metrics.disk}%` : '--', icon: HardDrive },
    { name: 'Server Uptime', value: metrics ? metrics.uptime : '--', icon: Clock }
  ];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><Activity /></div>
          <div>
            <h2>DevOps<span>Hub</span></h2>
            <small>COMMAND CENTER</small>
          </div>
        </div>

        <p className="menu-label">WORKSPACE</p>
        <div className="menu active"><LayoutDashboard /> Overview</div>
        <div className="menu"><Server /> Servers</div>
        <div className="menu"><Database /> Database</div>
        <div className="menu"><GitBranch /> CI / CD Pipeline</div>

        <div className="sidebar-bottom">
          <ShieldCheck />
          <div>
            <strong>Infrastructure</strong>
            <small>Monitoring Console</small>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <span className="breadcrumb">WORKSPACE / OVERVIEW</span>
            <h1>Dashboard Overview</h1>
          </div>
          <div className="top-actions">
            <span className="live-dot">● LIVE MONITORING</span>
            <button className="refresh" onClick={fetchMetrics}>
              <RefreshCw size={16} /> Refresh
            </button>
          </div>
        </header>

        <section className="welcome">
          <div>
            <span className="eyebrow">INFRASTRUCTURE CONTROL</span>
            <h2>Welcome to your Command Center.</h2>
            <p>Monitor your server infrastructure and deployment status in one place.</p>
          </div>
          <div className="welcome-icon"><Server size={58} /></div>
        </section>

        <div className="section-heading">
          <div>
            <h2>System Resources</h2>
            <p>Live server performance metrics</p>
          </div>
          <span className="updated">Updated: {lastUpdated}</span>
        </div>

        <section className="metrics">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div className="metric-card" key={card.name}>
                <div className="metric-top">
                  <span>{card.name}</span>
                  <div className="metric-icon"><Icon /></div>
                </div>
                <h3>{card.value}</h3>
                <small>{metrics ? 'Server reported value' : 'Waiting for backend API'}</small>
              </div>
            );
          })}
        </section>

        <section className="lower-grid">
          <div className="panel">
            <div className="panel-heading">
              <div>
                <h2>Infrastructure Health</h2>
                <p>Service availability</p>
              </div>
              <Activity />
            </div>

            <div className="service">
              <div className="service-name"><Server /> Ubuntu Server</div>
              <span className={metrics ? 'healthy' : 'pending'}>
                {metrics ? 'Connected' : 'Checking'}
              </span>
            </div>

            <div className="service">
              <div className="service-name"><Globe /> Backend API</div>
              <span className={metrics ? 'healthy' : 'pending'}>
                {metrics ? 'Online' : 'Waiting'}
              </span>
            </div>

            <div className="service">
              <div className="service-name"><Database /> MongoDB</div>
              <span className="pending">Not configured</span>
            </div>
          </div>

          <div className="panel">
            <div className="panel-heading">
              <div>
                <h2>Deployment Status</h2>
                <p>CI/CD pipeline overview</p>
              </div>
              <GitBranch />
            </div>

            <div className="pipeline-step">
              <CheckCircle2 className="success-icon" />
              <div><strong>GitHub Repository</strong><small>Source code configured</small></div>
            </div>
            <div className="pipeline-step">
              <CheckCircle2 className="success-icon" />
              <div><strong>Jenkins Pipeline</strong><small>Pipeline configured</small></div>
            </div>
            <div className="pipeline-step">
              <AlertCircle className="pending-icon" />
              <div><strong>Full-Stack Deployment</strong><small>In progress</small></div>
            </div>
          </div>
        </section>

        <footer>
          <span>DEVOPSHUB © 2026</span>
          <span>{loading ? 'Connecting...' : 'Monitoring interface ready'}</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
