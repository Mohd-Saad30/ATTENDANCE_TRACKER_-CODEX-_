import React, { useState } from "react";
import { RiArrowDownSLine } from "react-icons/ri";

const AttendanceAccordion = () => {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [showAttendance, setShowAttendance] = useState(false);

  const [openAccordion, setOpenAccordion] = useState(null);

  const attendanceData = [
    {
      subjectName: "Data Structures",
      teacherName: "Mr. Alan Turing",
      subjectCode: "CS301",
      status: "Present",
      timePeriod: "9:00 AM - 10:00 AM",
    },
    {
      subjectName: "Algorithms",
      teacherName: "Ms. Ada Lovelace",
      subjectCode: "CS302",
      status: "Absent",
      timePeriod: "10:00 AM - 11:00 AM",
    },
    {
      subjectName: "Database Systems",
      teacherName: "Mr. Edgar Codd",
      subjectCode: "CS303",
      status: "Present",
      timePeriod: "11:00 AM - 12:00 PM",
    },
  ];

  const handleShowAttendance = () => {
    if (fromDate && toDate) {
      setShowAttendance(true);
    } else {
      alert('Please select both "From" and "To" dates.');
    }
  };

  const toggleAccordion = (section) => {
    setOpenAccordion(openAccordion === section ? null : section);
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-4 font-sans">
      <div className="space-y-4">
        <div className="border border-gray-200 rounded-lg shadow-sm overflow-hidden">
          <button
            onClick={() => toggleAccordion("today")}
            className={`w-full flex items-center justify-between text-left p-4 font-semibold text-lg ${
              openAccordion === "today"
                ? "bg-teal-50 text-teal-800"
                : "bg-white text-teal-700 hover:bg-teal-50"
            } focus:outline-none transition-colors duration-300`}
          >
            <span>Today's Attendance</span>
            <RiArrowDownSLine
              className={`transform transition-transform duration-300 text-teal-500 ${
                openAccordion === "today" ? "rotate-180" : ""
              }`}
              size={24}
            />
          </button>
          <div
            className={`overflow-hidden transition-all duration-500 ease-in-out ${
              openAccordion === "today" ? "max-h-screen" : "max-h-0"
            }`}
          >
            <div className="p-4 bg-white border-t border-gray-200">
              {attendanceData.map((item, index) => (
                <div
                  key={index}
                  className="p-4 border rounded-md mb-3 bg-gray-50 shadow-sm"
                >
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                    <div>
                      <strong className="font-medium text-gray-800">
                        Subject:
                      </strong>{" "}
                      {item.subjectName}
                    </div>
                    <div>
                      <strong className="font-medium text-gray-800">
                        Teacher:
                      </strong>{" "}
                      {item.teacherName}
                    </div>
                    <div>
                      <strong className="font-medium text-gray-800">
                        Code:
                      </strong>{" "}
                      {item.subjectCode}
                    </div>
                    <div>
                      <strong className="font-medium text-gray-800">
                        Time:
                      </strong>{" "}
                      {item.timePeriod}
                    </div>
                    <div className="col-span-2">
                      <strong className="font-medium text-gray-800">
                        Status:
                      </strong>
                      <span
                        className={`font-bold ml-2 ${
                          item.status === "Present"
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border border-gray-200 rounded-lg shadow-sm overflow-hidden">
          <button
            onClick={() => toggleAccordion("subjectWise")}
            className={`w-full flex items-center justify-between text-left p-4 font-semibold text-lg ${
              openAccordion === "subjectWise"
                ? "bg-teal-50 text-teal-800"
                : "bg-white text-teal-700 hover:bg-teal-50"
            } focus:outline-none transition-colors duration-300`}
          >
            <span>Subject Wise Attendance</span>
            <RiArrowDownSLine
              className={`transform transition-transform duration-300 text-teal-500 ${
                openAccordion === "subjectWise" ? "rotate-180" : ""
              }`}
              size={24}
            />
          </button>
          <div
            className={`overflow-hidden transition-all duration-500 ease-in-out ${
              openAccordion === "subjectWise" ? "max-h-screen" : "max-h-0"
            }`}
          >
            <div className="p-4 bg-white border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <label className="flex flex-col text-sm font-medium text-gray-700">
                  From Date:
                  <input
                    type="date"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    className="mt-1 p-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500"
                  />
                </label>
                <label className="flex flex-col text-sm font-medium text-gray-700">
                  To Date:
                  <input
                    type="date"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    className="mt-1 p-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500"
                  />
                </label>
                <button
                  onClick={handleShowAttendance}
                  className="self-end px-4 py-2 bg-teal-600 text-white font-semibold rounded-md shadow-sm hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
                >
                  Show
                </button>
              </div>

              {showAttendance && (
                <div className="mt-6 pt-4 border-t border-dashed">
                  <h4 className="font-semibold text-gray-800">
                    Showing attendance from{" "}
                    <strong className="text-teal-700">{fromDate}</strong> to{" "}
                    <strong className="text-teal-700">{toDate}</strong>.
                  </h4>
                  <p className="mt-2 text-sm text-gray-600">
                    Filtered attendance details will be displayed here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceAccordion;
