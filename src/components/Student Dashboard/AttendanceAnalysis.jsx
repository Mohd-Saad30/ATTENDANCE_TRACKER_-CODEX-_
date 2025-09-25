import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const AttendanceAnalysis = () => {
  const data = {
    labels: ["Math", "Physics", "English", "Science", "History"],
    datasets: [
      {
        label: "Attendance %",
        data: [85, 78, 92, 88, 75],
        backgroundColor: "rgba(59, 130, 246, 0.5)",
        borderColor: "rgba(59, 130, 246, 1)",
        borderWidth: 1,
        hoverBackgroundColor: "rgba(59, 130, 246, 0.8)",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        labels: {
          font: {
            size: 14,
            family: "'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",
          },
          color: "#4B5563",
        },
      },
      title: {
        display: true,
        text: "Subject-wise Attendance Percentage",
        font: {
          size: 20,
          weight: "bold",
          family: "'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",
        },
        color: "#1F2937",
      },
      tooltip: {
        backgroundColor: "#1F2937",
        titleFont: {
          size: 16,
        },
        bodyFont: {
          size: 14,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: function (value) {
            return value + "%";
          },
          color: "#4B5563",
          font: {
            size: 12,
          },
        },
        grid: {
          color: "#E5E7EB",
        },
      },
      x: {
        ticks: {
          color: "#4B5563",
          font: {
            size: 12,
          },
        },
        grid: {
          display: false,
        },
      },
    },
  };

  const stats = [
    { label: "Overall Attendance", value: "83.6%", color: "text-blue-600" },
    {
      label: "Highest Attendance",
      value: "English (92%)",
      color: "text-green-600",
    },
    {
      label: "Lowest Attendance",
      value: "History (75%)",
      color: "text-red-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Attendance Analysis
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500"
            >
              <h3 className="text-sm font-medium text-gray-500">
                {stat.label}
              </h3>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md">
          <div className="h-80 sm:h-96">
            <Bar data={data} options={options} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceAnalysis;
