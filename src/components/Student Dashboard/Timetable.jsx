import  { useState } from 'react';
import { RiArrowDownSLine } from 'react-icons/ri';


const weekdays = [
    { short: 'Mon', full: 'Monday', periods: [{ title: 'Period 1', time: '9:00-10:00', subject: 'Math', code: 'MTH101', teacher: 'Mr. Sharma' }, { title: 'Period 2', time: '10:15-11:15', subject: 'Physics', code: 'PHY101', teacher: 'Mrs. Patel' }] },
    { short: 'Tue', full: 'Tuesday', periods: [{ title: 'Period 1', time: '9:00-10:00', subject: 'English', code: 'ENG101', teacher: 'Ms. Verma' }] },
    { short: 'Wed', full: 'Wednesday', periods: [{ title: 'Period 1', time: '9:00-10:00', subject: 'Science', code: 'SCI101', teacher: 'Dr. Singh' }] },
    { short: 'Thu', full: 'Thursday', periods: [{ title: 'Period 1', time: '9:00-10:00', subject: 'History', code: 'HIS101', teacher: 'Mrs. Gupta' }] },
    { short: 'Fri', full: 'Friday', periods: [{ title: 'Period 1', time: '9:00-10:00', subject: 'Art', code: 'ART101', teacher: 'Ms. Das' }] },
    { short: 'Sat', full: 'Saturday', periods: [] }, 
];

const TimetableAccordion = () => {
  const [openAccordion, setOpenAccordion] = useState(null);
  const [selectedWeekdayIndex, setSelectedWeekdayIndex] = useState(null);

  const handleToggle = (section) => {
    setOpenAccordion(openAccordion === section ? null : section);
  };


  const today = new Date().toLocaleDateString('en-US', { weekday: 'short' });
  const todayTimetable = weekdays.find(day => day.short === today);

  return (
    <div className="w-full max-w-3xl mx-auto p-4 font-sans">
      <div className="space-y-4">

        <div className="border border-gray-200 rounded-lg shadow-sm overflow-hidden">
          <button
            onClick={() => handleToggle('today')}
            className={`w-full flex items-center justify-between text-left p-4 font-semibold text-lg ${
              openAccordion === 'today' ? 'bg-teal-50 text-teal-800' : 'bg-white text-teal-700 hover:bg-teal-50'
            } focus:outline-none transition-colors duration-300`}
          >
            <div className="flex items-center">
              <span>Today's Timetable</span>
              <span className="mx-2 text-gray-400">&rarr;</span>
              <span className="font-bold text-teal-600">{todayTimetable?.full || 'No Classes'}</span>
            </div>
            <RiArrowDownSLine
              className={`transform transition-transform duration-300 text-teal-500 ${
                openAccordion === 'today' ? 'rotate-180' : ''
              }`}
              size={24}
            />
          </button>
          <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openAccordion === 'today' ? 'max-h-screen' : 'max-h-0'}`}>
            <div className="p-4 bg-white border-t border-gray-200">
              {todayTimetable && todayTimetable.periods.length > 0 ? (
                todayTimetable.periods.map((period, index) => (
                  <div key={index} className="p-4 border rounded-md mb-3 bg-gray-50 shadow-sm">
                    <h3 className="font-bold text-teal-700 mb-2">{period.title} <span className="text-sm font-normal text-gray-500">({period.time})</span></h3>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-gray-800">
                      <div><strong className="font-medium">Subject:</strong> {period.subject}</div>
                      <div><strong className="font-medium">Teacher:</strong> {period.teacher}</div>
                      <div><strong className="font-medium">Code:</strong> {period.code}</div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-500 italic">No classes scheduled for today.</p>
              )}
            </div>
          </div>
        </div>

  
        <div className="border border-gray-200 rounded-lg shadow-sm overflow-hidden">
          <button
            onClick={() => handleToggle('weekly')}
            className={`w-full flex items-center justify-between text-left p-4 font-semibold text-lg ${
              openAccordion === 'weekly' ? 'bg-teal-50 text-teal-800' : 'bg-white text-teal-700 hover:bg-teal-50'
            } focus:outline-none transition-colors duration-300`}
          >
            <span>Weekly Timetable</span>
            <RiArrowDownSLine
              className={`transform transition-transform duration-300 text-teal-500 ${
                openAccordion === 'weekly' ? 'rotate-180' : ''
              }`}
              size={24}
            />
          </button>
          <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openAccordion === 'weekly' ? 'max-h-screen' : 'max-h-0'}`}>
            <div className="p-4 bg-white border-t border-gray-200">
              <div className="flex flex-wrap justify-center gap-3 mb-6">
                {weekdays.map((day, idx) => (
                  <button
                    key={day.short}
                    onClick={() => setSelectedWeekdayIndex(idx)}
                    className={`px-4 py-2 rounded-full font-semibold shadow-md transition-all duration-200 border ${
                      selectedWeekdayIndex === idx
                        ? 'bg-teal-600 text-white border-teal-700 scale-105'
                        : 'bg-white text-teal-700 border-gray-300 hover:bg-teal-50'
                    }`}
                  >
                    {day.short}
                  </button>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-dashed">
                {selectedWeekdayIndex !== null ? (
                  <div>
                    <h2 className="text-xl font-bold mb-4 text-teal-800">{weekdays[selectedWeekdayIndex].full}</h2>
                    {weekdays[selectedWeekdayIndex].periods.length > 0 ? (
                      weekdays[selectedWeekdayIndex].periods.map((period, idx) => (
                        <div key={idx} className="p-4 border rounded-md mb-3 bg-gray-50 shadow-sm">
                          <h3 className="font-bold text-teal-700 mb-2">{period.title} <span className="text-sm font-normal text-gray-500">({period.time})</span></h3>
                          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-gray-800">
                             <div><strong className="font-medium">Subject:</strong> {period.subject}</div>
                             <div><strong className="font-medium">Teacher:</strong> {period.teacher}</div>
                             <div><strong className="font-medium">Code:</strong> {period.code}</div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-center text-gray-500 italic">No classes scheduled for this day.</p>
                    )}
                  </div>
                ) : (
                  <p className="text-center text-gray-500 italic">Please select a day to view its timetable.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimetableAccordion;
