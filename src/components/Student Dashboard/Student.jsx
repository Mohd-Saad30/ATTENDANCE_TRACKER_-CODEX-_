import { useState } from "react";

import AttendanceAccordion from "./Attendance";
import TimetableAccordion from "./Timetable";
import AttendanceAnalysis from "./AttendanceAnalysis";
import HomeDashboard from "./Homedashooard";

function Calendar() {
  return <TimetableAccordion />;
}

function Profile() {
  return <AttendanceAnalysis />;
}

function Attendance() {
  return <AttendanceAccordion />;
}

function Notice() {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-gray-800">Notice</h2>
      <p>Latest notices and announcements will be shown here.</p>
    </div>
  );
}

function Home() {
  return <HomeDashboard />;
}

function Student() {
  const [selectedMenu, setSelectedMenu] = useState("home");

  function renderMainContent() {
    switch (selectedMenu) {
      case "Analysis":
        return <Profile />;
      case "timetable":
        return <Calendar />;
      case "attendance":
        return <Attendance />;
      case "notice":
        return <Notice />;
      default:
        return <Home />;
    }
  }

  return (
    <div className="grid grid-cols-[220px_1fr_1fr_1fr] grid-rows-[140px_1fr_50px] min-h-screen bg-gray-50">
      <header className="col-span-4 row-start-1 row-end-2 flex flex-col px-16 py-2 bg-gradient-to-r from-purple-500 to-indigo-300 shadow-xl text-white">
        <div className="flex justify-end  pb-0">
          <div className="flex items-center space-x-5">
            <div className="flex flex-col text-right">
              <span className="font-semibold text-lg leading-tight">
                Mohd Saad
              </span>
              <span className="text-sm opacity-90 leading-tight">
                Third Year
              </span>
            </div>

            <img
              // src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGCAana1RVQBntJE0JYM3ah-iWKCVYY2xb8w&s"
              alt="User Avatar"
              className="w-14 h-14 rounded-full border-3 border-white/70 shadow-md object-cover"
            />
          </div>
        </div>

        <div className="flex items-center justify-between p-1">
          <div className="flex flex-col max-w-[50%]">
            <div className="text-sm font-light opacity-80 mb-1">
              {new Date().toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
            <div className="text-4xl font-extrabold tracking-tight">
              Welcome Back!
            </div>
          </div>

          <div className="flex justify-end">
            <img
              className="h-15 w-auto object-contain shadow-lg rounded-lg"
              src="https://img.freepik.com/premium-photo/professional-3d-cartoon-image-student-with-white-background_899449-48540.jpg"
              alt="Student Illustration"
            />
          </div>
        </div>
      </header>

      <div className=" col-start-1 col-end-2 row-start-1 row-end-4 p-3">
        <aside className="  rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-300 text-white flex flex-col justify-between gap-8 shadow-2xl h-[95%]">
          <div className="pt-4 border-b border-indigo-500/50 ">
            <img
              src="https://cdn.dribbble.com/userupload/6430564/file/original-bf1d2edd10edc8ed657b9def15eabacf.jpg?resize=1024x764&vertical=center"
              alt="Student Dashboard Logo"
              className="rounded-full w-24 h-24 mx-auto mb-4 border-4 border-white shadow-md "
            />
            <h1 className="text-2xl font-extrabold text-center ">
              Student Portal
            </h1>
          </div>

          <nav className="flex-grow">
            <ul className="space-y-2">
              {["home", "Analysis", "timetable", "attendance", "notice"].map(
                (menu) => (
                  <li
                    key={menu}
                    onClick={() => setSelectedMenu(menu)}
                    className={`
              flex items-center space-x-3 p-3 rounded-lg transition-all duration-200
              cursor-pointer font-medium hover:bg-white/10 hover:translate-x-1
              ${
                selectedMenu === menu
                  ? "bg-white/20 font-bold text-white shadow-md"
                  : "text-indigo-200"
              }
            `}
                  >
                    <span>
                      {menu === "home" && "🏠"}
                      {menu === "Analysis" && "👤"}
                      {menu === "timetable" && "📅"}
                      {menu === "attendance" && "✅"}
                      {menu === "notice" && "📢"}
                    </span>
                    <span className="capitalize">{menu}</span>
                  </li>
                )
              )}
            </ul>
          </nav>

          <button className="mt-auto  text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-950 transition duration-200 shadow-lg  text-center ">
            <span className="mr-2">➡️</span>Logout
          </button>
        </aside>
      </div>

      <main className="col-start-2 col-end-5 row-start-2 row-end-3 bg-gray-100 p-2 rounded-xl shadow-inner border border-gray-200/50">
        <div className="p-2 h-full bg-gradient-to-br from-white to-gray-50/30">
          {renderMainContent()}
        </div>
      </main>

      <footer className="col-span-4 row-start-3 row-end-4 bg-gradient-to-r from-purple-400 to-indigo-500 text-white flex items-center justify-center text-sm shadow-inner">
        &copy; {new Date().getFullYear()} Student Dashboard. All rights
        reserved.
      </footer>
    </div>
  );
}

export default Student;
