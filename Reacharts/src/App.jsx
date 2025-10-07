import React, { useState } from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LabelList,
} from "recharts";

const App = () => {
  const dataSets = {
    categorySales: [
      { category: "Electronics", sales: 15400, profit: 3850, orders: 1240 },
      { category: "Clothing", sales: 12800, profit: 3200, orders: 1840 },
      { category: "Home & Kitchen", sales: 9500, profit: 2375, orders: 950 },
      { category: "Books", sales: 6200, profit: 1550, orders: 1550 },
      { category: "Sports", sales: 8100, profit: 2025, orders: 810 },
      { category: "Beauty", sales: 7300, profit: 1825, orders: 1460 },
    ],
    regionPerformance: [
      { region: "North America", sales: 25600, profit: 6400, orders: 2560 },
      { region: "Europe", sales: 18900, profit: 4725, orders: 1890 },
      { region: "Asia", sales: 21200, profit: 5300, orders: 2120 },
      { region: "South America", sales: 7800, profit: 1950, orders: 780 },
      { region: "Africa", sales: 5300, profit: 1325, orders: 530 },
      { region: "Oceania", sales: 4900, profit: 1225, orders: 490 },
    ],
  };

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8", "#82ca9d"];

  const [chartData, setChartData] = useState(dataSets.categorySales);
  const [selectedSet, setSelectedSet] = useState("categorySales");

  // 🟣 Handle dataset change
  const handleDataSetChange = (setName) => {
    setChartData(dataSets[setName]);
    setSelectedSet(setName);
  };

  const buttonStyle = {
    marginRight: "10px",
    padding: "10px 20px",
    backgroundColor: "#9b5de5",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  };

  // 🟢 Calculate totals
  const totalSales = chartData.reduce((sum, item) => sum + item.sales, 0);
  const totalProfit = chartData.reduce((sum, item) => sum + item.profit, 0);
  const totalOrders = chartData.reduce((sum, item) => sum + item.orders, 0);

  // 🟡 Axis & pie keys
  const xAxisDataKey = selectedSet === "categorySales" ? "category" : "region";
  const pieNameKey = selectedSet === "categorySales" ? "category" : "region";

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <header style={{ textAlign: "center", marginBottom: "30px" }}>
        <h1>E-commerce Sales Dashboard</h1>
      </header>

      {/* 🟠 Dataset buttons */}
      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        <button
          style={buttonStyle}
          onClick={() => handleDataSetChange("categorySales")}
          disabled={selectedSet === "categorySales"}
        >
          Category Sales
        </button>
        <button
          style={buttonStyle}
          onClick={() => handleDataSetChange("regionPerformance")}
          disabled={selectedSet === "regionPerformance"}
        >
          Region Performance
        </button>
      </div>

      <h2 style={{ textAlign: "center", color: "#555" }}>
        {selectedSet === "categorySales"
          ? "Sales by Product Category"
          : "Sales by Geographic Region"}
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          flexWrap: "wrap",
        }}
      >
        {/* 🟣 Bar Chart */}
        <div
          style={{
            width: "60%",
            minWidth: "400px",
            margin: "10px",
            backgroundColor: "#f9f9f9",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
          }}
        >
          <ResponsiveContainer width="100%" height={400}>
            <BarChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={xAxisDataKey} />
              <YAxis
                label={{ value: "Amount ($)", angle: -90, position: "insideLeft" }}
              />
              <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
              <Legend />
              <Bar dataKey="sales" fill="#8884d8" name="Sales">
                <LabelList
                  dataKey="sales"
                  position="top"
                  formatter={(value) => value.toLocaleString()}
                />
              </Bar>
              <Bar dataKey="profit" fill="#82ca9d" name="Profit">
                <LabelList
                  dataKey="profit"
                  position="top"
                  formatter={(value) => value.toLocaleString()}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 🟢 Pie Chart */}
        <div
          style={{
            width: "59%",
            minWidth: "300px",
            margin: "10px",
            backgroundColor: "#f9f9f9",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
          }}
        >
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                outerRadius={150}
                fill="#8884d8"
                dataKey="sales"
                nameKey={pieNameKey}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 🟣 Summary Section */}

      
      <div
        style={{
          marginTop: "20px",
        backgroundColor: "#2c3e50",
          padding: "25px",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h3 style={{ textAlign: "center", color: "#ecf0f1", marginBottom: "15px" }}>
          Order Summary
        </h3>
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          <div
            style={{
              backgroundColor: "#34495e",
              padding: "15px",
              borderRadius: "8px",
              textAlign: "center",
              width: "30%",
              margin:"5px"
            }}
          >
            <h4 style={{ color: "#f1c40f" }}>Total Sales</h4>
            <p style={{ fontSize: "24px", fontWeight: "bold" }}>
              ${totalSales.toLocaleString()}
            </p>
          </div>

          <div
            style={{
               backgroundColor: "#34495e",
              padding: "15px",
              borderRadius: "8px",
              textAlign: "center",
              width: "30%",
                 margin:"5px"
            }}
          >
           <h4 style={{ color: "#2ecc71" }}>Total Profit</h4>
            <p style={{ fontSize: "24px", fontWeight: "bold" }}>
              ${totalProfit.toLocaleString()}
            </p>
          </div>

          <div
            style={{
              backgroundColor: "#34495e",
              padding: "15px",
              borderRadius: "8px",
              textAlign: "center",
                 margin:"5px",
              width: "30%",
            }}
          >
          <h4 style={{ color: "#e74c3c" }}>Total Orders</h4>
            <p style={{ fontSize: "24px", fontWeight: "bold" }}>
              {totalOrders.toLocaleString()}
            </p>
          </div>
        </div>
      </div>









      <p
        style={{
          textAlign: "center",
          marginTop: "30px",
          fontSize: "16px",
          color: "#666",
        }}
      >
        Selected Data Set:{" "}
        <span style={{ fontWeight: "bold" }}>
          {selectedSet === "categorySales"
            ? "Category Sales"
            : "Region Performance"}
        </span>
      </p>
    </div>
  );
};

export default App;
