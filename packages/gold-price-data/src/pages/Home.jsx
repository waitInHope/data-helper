import React, { useState, useEffect } from 'react';
import { fetchCurrentGoldPrice } from '../services/goldApi';
import './Home.css';

// 检测是否在 iframe 中运行
const isInIframe = window.self !== window.top;
// 检测是否在 Garfish 环境中
const isInGarfish = window.__GARFISH__;

function Home() {
  const [goldPrice, setGoldPrice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(null);

  const mockGoldPrices = [
    { type: '黄金T+D', price: '685.25', change: '+1.2%', up: true },
    { type: '上海金', price: '682.80', change: '+0.8%', up: true },
    { type: '伦敦金', price: '2,050.50', change: '-0.3%', up: false },
    { type: '纽约金', price: '2,048.30', change: '-0.2%', up: false },
  ];

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetchCurrentGoldPrice();
      if (response.code === 200) {
        setGoldPrice(response.data);
        setLastUpdate(response.data.updateTime);
      }
    } catch (error) {
      console.error('获取黄金价格失败:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-page">
      {/* 只在独立运行时显示标题和刷新按钮 */}
      {!isInGarfish && !isInIframe && (
        <div className="header">
          <h2>📈 实时黄金价格</h2>
          <div className="update-info">
            {lastUpdate && <span>最后更新: {lastUpdate}</span>}
            <button className="refresh-btn" onClick={fetchData} disabled={loading}>
              {loading ? '刷新中...' : '🔄 刷新'}
            </button>
          </div>
        </div>
      )}

      {loading && !goldPrice ? (
        <div className="price-grid">
          {Array(4)
            .fill(null)
            .map((_, index) => (
              <div key={index} className="price-card skeleton">
                <div className="skeleton-text skeleton-title" />
                <div className="skeleton-text skeleton-price" />
                <div className="skeleton-text skeleton-change" />
              </div>
            ))}
        </div>
      ) : (
        <div className="price-grid">
          {mockGoldPrices.map((item, index) => (
            <div key={index} className="price-card">
              <div className="price-type">{item.type}</div>
              <div className="price-value">{item.price}</div>
              <div className={`price-change ${item.up ? 'up' : 'down'}`}>
                {item.change}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="reminder-section">
        {/* 只在独立运行时显示标题 */}
        {!isInGarfish && !isInIframe && (
          <h3>🔔 价格提醒设置</h3>
        )}
        <div className="reminder-form">
          <div className="form-group">
            <label>价格类型:</label>
            <select className="form-select">
              <option>黄金T+D</option>
              <option>上海金</option>
              <option>伦敦金</option>
              <option>纽约金</option>
            </select>
          </div>
          <div className="form-group">
            <label>触发价格:</label>
            <input type="number" className="form-input" placeholder="输入触发价格" />
          </div>
          <div className="form-group">
            <label>提醒类型:</label>
            <select className="form-select">
              <option>高于此价格</option>
              <option>低于此价格</option>
            </select>
          </div>
          <button className="add-reminder-btn">+ 添加提醒</button>
        </div>
      </div>
    </div>
  );
}

export default Home;
