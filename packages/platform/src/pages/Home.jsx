import React from 'react';
import './Home.css';

function Home() {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h2>欢迎使用数据助手</h2>
        <p>实时关注您关心的数据，智能提醒重要信息</p>
      </div>
      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">📊</div>
          <h3>自动更新</h3>
          <p>每日自动获取最新数据，无需手动刷新</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">⏰</div>
          <h3>数据提醒</h3>
          <p>设置自定义提醒阈值，重要变化及时通知</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📈</div>
          <h3>数据可视化</h3>
          <p>直观的图表展示，轻松洞察数据趋势</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
