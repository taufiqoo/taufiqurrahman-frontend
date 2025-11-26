import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MeetingRoomPage from './pages/MeetingRoomPage';
import BookingMeetingPage from './pages/BookingMeetingPage';

const App: React.FC = () => {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<MeetingRoomPage />} />
            <Route path="/booking-meeting" element={<BookingMeetingPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;
