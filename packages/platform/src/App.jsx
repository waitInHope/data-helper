import React from "react";
import { BrowserRouter, Link, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import "./App.css";

const basename = "/";

// 子组件用于处理子应用加载
function SubAppLoader() {
  const location = useLocation();
  const isGoldPriceRoute = location.pathname === "/gold-price-data";

  return (
    <div id="sub-app-container">
      {isGoldPriceRoute && (
        <iframe 
          src="http://localhost:3005/" 
          width="100%" 
          height="800px" 
          frameBorder="0"
          title="黄金价格子应用"
        />
      )}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter basename={basename}>
      <div className="app-container">
        <header className="app-header">
          <h1>数据助手</h1>
          <nav className="app-nav">
            <Link to="/">首页</Link>
            <Link to="/gold-price-data">黄金价格</Link>
          </nav>
        </header>
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
          <SubAppLoader />
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
