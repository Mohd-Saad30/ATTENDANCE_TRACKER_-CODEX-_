import React from "react";
import {
  FiUser,
  FiBarChart2,
  FiClock,
  FiBell,
  FiBookOpen,
  FiChevronRight,
} from "react-icons/fi";

const HomeDashboard = () => {
  const currentClass = {
    subject: "Physics",
    teacher: "Mrs. Patel",
    time: "10:15 AM - 11:15 AM",
    room: "Room 102",
    status: "Ongoing",
  };

  const upcomingClasses = [
    { subject: "English", time: "11:30 AM - 12:30 PM", teacher: "Ms. Verma" },
    { subject: "History", time: "1:30 PM - 2:30 PM", teacher: "Mrs. Gupta" },
  ];

  const recentNotices = [
    { title: "Mid-term exam schedule released", date: "Sep 24, 2025" },
    { title: "Science fair participation deadline", date: "Sep 22, 2025" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <p className="text-gray-500">Here's your summary for today.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Class in Session
              </h2>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-md">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-lg font-bold text-blue-800">
                      {currentClass.subject}
                    </p>
                    <p className="text-sm text-gray-600">
                      {currentClass.teacher}
                    </p>
                    <p className="text-sm text-gray-500 flex items-center mt-1">
                      <FiClock className="mr-2" /> {currentClass.time}
                    </p>
                  </div>
                  <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded-full animate-pulse">
                    {currentClass.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Upcoming Classes
              </h2>
              <div className="space-y-4">
                {upcomingClasses.map((cls, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-md hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center">
                      <div className="p-2 bg-gray-200 rounded-full mr-4">
                        <FiClock className="text-gray-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-700">
                          {cls.subject}
                        </p>
                        <p className="text-sm text-gray-500">
                          {cls.time} - {cls.teacher}
                        </p>
                      </div>
                    </div>
                    <FiChevronRight className="text-gray-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Recent Notices
            </h2>
            <div className="space-y-4">
              {recentNotices.map((notice, index) => (
                <div key={index} className="p-3 border-b border-gray-100">
                  <p className="font-semibold text-gray-700">{notice.title}</p>
                  <p className="text-xs text-gray-400 mt-1">{notice.date}</p>
                </div>
              ))}
              <a
                href="#"
                className="text-sm font-semibold text-blue-600 hover:underline"
              >
                View All Notices
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeDashboard;
