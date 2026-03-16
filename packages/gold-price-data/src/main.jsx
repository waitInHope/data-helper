import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

console.log('子应用 main.jsx 加载');

let root;

function render(props = {}) {
  console.log('子应用 render 函数被调用:', props);
  const { container } = props;
  console.log('子应用 container:', container);
  
  try {
    root = ReactDOM.createRoot(
      container || document.getElementById("root"),
    );
    console.log('子应用 root 创建成功');
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    );
    console.log('子应用渲染成功');
  } catch (error) {
    console.error('子应用渲染失败:', error);
  }
}

// 检测是否在 iframe 中运行
const isInIframe = window.self !== window.top;
console.log('子应用 window.__GARFISH__:', window.__GARFISH__);
console.log('子应用是否在 iframe 中运行:', isInIframe);

if (!window.__GARFISH__ && !isInIframe) {
  console.log('子应用独立运行');
  render();
} else if (isInIframe) {
  console.log('子应用在 iframe 环境中运行，直接渲染');
  render();
} else {
  console.log('子应用在 Garfish 环境中运行，等待 Garfish 调用');
}

console.log('子应用 provider 导出');
export const provider = (props) => {
  console.log('子应用 provider 被调用:', props);
  return {
    render: () => render(props),
    destroy: () => {
      console.log('子应用 destroy 被调用');
      if (root) {
        root.unmount();
      }
    },
  };
};
