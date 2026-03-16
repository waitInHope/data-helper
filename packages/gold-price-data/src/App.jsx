import React from "react";
import {
  BrowserRouter,
  Link,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import Home from "./pages/Home";
import Query from "./pages/Query";
import "./App.css";

// 检测是否在 iframe 中运行
const isInIframe = window.self !== window.top;
// 检测是否在 Garfish 环境中
const isInGarfish = window.__GARFISH__;
// 确定 basename：在 Garfish 环境中使用 "/gold-price-data"，在 iframe 中使用空字符串
const basename = isInGarfish ? "/gold-price-data" : "";
console.log('子应用 basename:', basename);
console.log('是否在 Garfish 环境中:', isInGarfish);
console.log('是否在 iframe 中运行:', isInIframe);

function Navigation() {
  const navigate = useNavigate();

  const goToPlatformHome = () => {
    if (isInGarfish) {
      // 在 Garfish 环境中，使用 window.location.href 跳转到主应用首页
      window.location.href = "/";
    } else if (isInIframe) {
      // 在 iframe 环境中，使用 window.top.location.href 跳转到主应用首页
      window.top.location.href = "/";
    } else {
      // 独立运行时，使用 navigate 导航到子应用首页
      navigate("/");
    }
  };

  return (
    <nav className="sub-nav">
      {(isInGarfish || isInIframe) && (
        <button className="back-btn" onClick={goToPlatformHome}>
          ← 返回平台首页
        </button>
      )}
      {/* 只在独立运行时显示子应用的导航链接 */}
      {!isInGarfish && !isInIframe && (
        <>
          <Link to="/">实时价格</Link>
          <Link to="/query">历史查询</Link>
        </>
      )}
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter basename={basename}>
      <div className="gold-price-app">
        {/* 只在独立运行时显示导航栏 */}
        {!isInGarfish && !isInIframe && (
          <Navigation />
        )}
        <div className="sub-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/query" element={<Query />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
