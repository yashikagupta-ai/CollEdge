import React from 'react';

const Dashboard = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === 'completed').length;
  const inProgress = tasks.filter(t => t.status === 'in-progress').length;
  const pending = tasks.filter(t => t.status === 'pending').length;
  
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <section className="dashboard-section" aria-label="Task Analytics Dashboard">
      <div className="dashboard-grid">
        {/* Total Tasks */}
        <div className="stat-card">
          <div className="stat-info">
            <h3>Total Tasks</h3>
            <p>{total}</p>
          </div>
          <div className="stat-icon-wrapper" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9"/>
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
            </svg>
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="stat-card">
          <div className="stat-info">
            <h3>Pending</h3>
            <p>{pending}</p>
          </div>
          <div className="stat-icon-wrapper" style={{ backgroundColor: 'var(--pending-bg)', color: 'var(--pending)' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
        </div>

        {/* In Progress Tasks */}
        <div className="stat-card">
          <div className="stat-info">
            <h3>In Progress</h3>
            <p>{inProgress}</p>
          </div>
          <div className="stat-icon-wrapper" style={{ backgroundColor: 'var(--in-progress-bg)', color: 'var(--in-progress)' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
            </svg>
          </div>
        </div>

        {/* Completed Tasks */}
        <div className="stat-card">
          <div className="stat-info">
            <h3>Completed</h3>
            <p>{completed}</p>
          </div>
          <div className="stat-icon-wrapper" style={{ backgroundColor: 'var(--completed-bg)', color: 'var(--completed)' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      {total > 0 && (
        <div className="glass-card" style={{ padding: '1.25rem 1.5rem', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>
            <span>Task Completion Rate</span>
            <span>{completionRate}%</span>
          </div>
          <div style={{ height: '8px', backgroundColor: 'var(--border-color)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
            <div 
              style={{ 
                height: '100%', 
                width: `${completionRate}%`, 
                backgroundColor: 'var(--completed)', 
                borderRadius: 'var(--radius-full)',
                transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)' 
              }} 
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Dashboard;
