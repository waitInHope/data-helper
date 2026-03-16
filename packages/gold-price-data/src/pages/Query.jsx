import React, { useState, useEffect } from "react";
import ReactECharts from "echarts-for-react";
import dayjs from "dayjs";
import { fetchGoldPriceHistory } from "../services/goldApi";
import "./Query.css";

// 检测是否在 iframe 中运行
const isInIframe = window.self !== window.top;
// 检测是否在 Garfish 环境中
const isInGarfish = window.__GARFISH__;

function Query() {
  const [startDate, setStartDate] = useState(
    dayjs().subtract(30, "day").format("YYYY-MM-DD"),
  );
  const [endDate, setEndDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [priceData, setPriceData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [chartType, setChartType] = useState("line");

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetchGoldPriceHistory(startDate, endDate);
      if (response.code === 200) {
        setPriceData(response.data);
      }
    } catch (error) {
      console.error("获取黄金价格数据失败:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleQuery = () => {
    fetchData();
  };

  const getChartOption = () => {
    const dates = priceData.map((item) => item.date);
    const closePrices = priceData.map((item) => parseFloat(item.close));
    const openPrices = priceData.map((item) => parseFloat(item.open));
    const highPrices = priceData.map((item) => parseFloat(item.high));
    const lowPrices = priceData.map((item) => parseFloat(item.low));

    if (chartType === "line") {
      return {
        title: {
          text: "黄金价格走势图",
          left: "center",
        },
        tooltip: {
          trigger: "axis",
        },
        legend: {
          data: ["收盘价", "开盘价"],
          top: 30,
        },
        grid: {
          left: "3%",
          right: "4%",
          bottom: "3%",
          containLabel: true,
        },
        xAxis: {
          type: "category",
          boundaryGap: false,
          data: dates,
        },
        yAxis: {
          type: "value",
          scale: true,
        },
        series: [
          {
            name: "收盘价",
            type: "line",
            smooth: true,
            data: closePrices,
            itemStyle: { color: "#e74c3c" },
          },
          {
            name: "开盘价",
            type: "line",
            smooth: true,
            data: openPrices,
            itemStyle: { color: "#3498db" },
          },
        ],
      };
    }

    return {
      title: {
        text: "黄金价格K线图",
        left: "center",
      },
      tooltip: {
        trigger: "axis",
        formatter: function (params) {
          const data = params[0].data;
          return `${params[0].name}<br/>开盘: ${data[1]}<br/>收盘: ${data[2]}<br/>最低: ${data[3]}<br/>最高: ${data[4]}`;
        },
      },
      legend: {
        top: 30,
        data: ["K线"],
      },
      grid: {
        left: "3%",
        right: "4%",
        bottom: "3%",
        containLabel: true,
      },
      xAxis: {
        type: "category",
        data: dates,
      },
      yAxis: {
        type: "value",
        scale: true,
        splitArea: {
          show: true,
        },
      },
      series: [
        {
          name: "K线",
          type: "candlestick",
          data: priceData.map((item) => [
            parseFloat(item.open),
            parseFloat(item.close),
            parseFloat(item.low),
            parseFloat(item.high),
          ]),
        },
      ],
    };
  };

  return (
    <div className="query-page">
      <div className="filter-section">
        {/* 只在独立运行时显示标题 */}
        {!isInGarfish && !isInIframe && <h3>📊 黄金价格查询</h3>}
        <div className="filter-controls">
          <div className="control-group">
            <label>开始日期:</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              max={endDate}
            />
          </div>
          <div className="control-group">
            <label>结束日期:</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              min={startDate}
            />
          </div>
          <div className="control-group">
            <label>图表类型:</label>
            <select
              value={chartType}
              onChange={(e) => setChartType(e.target.value)}
            >
              <option value="line">折线图</option>
              <option value="candlestick">K线图</option>
            </select>
          </div>
          <button
            className="query-btn"
            onClick={handleQuery}
            disabled={loading}
          >
            {loading ? "查询中..." : "🔍 查询"}
          </button>
        </div>
      </div>

      <div className="chart-section">
        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner" />
            <p>正在加载数据...</p>
          </div>
        ) : (
          <ReactECharts
            option={getChartOption()}
            style={{ height: "500px", width: "100%" }}
            notMerge={true}
          />
        )}
      </div>

      {priceData.length > 0 && (
        <div className="data-table-section">
          <h3>📋 详细数据</h3>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>日期</th>
                  <th>开盘价</th>
                  <th>收盘价</th>
                  <th>最高价</th>
                  <th>最低价</th>
                  <th>成交量</th>
                </tr>
              </thead>
              <tbody>
                {priceData
                  .slice()
                  .reverse()
                  .map((item, index) => (
                    <tr key={index}>
                      <td>{item.date}</td>
                      <td>{item.open}</td>
                      <td>{item.close}</td>
                      <td>{item.high}</td>
                      <td>{item.low}</td>
                      <td>{(item.volume / 10000).toFixed(0)}万</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default Query;
