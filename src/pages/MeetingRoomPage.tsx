import React, { useEffect, useState } from 'react';
import { ChevronLeft, Plus } from 'lucide-react';
import ReservationTable from '../components/ReservationTable';
import { Link } from 'react-router-dom';

const MeetingRoomPage: React.FC = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReservations = async () => {
    try {
      const res = await fetch('http://localhost:3000/api/list');
      const json = await res.json();
      setReservations(json.data || []);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <Link
            to="/"
            className="w-12 h-12 flex items-center justify-center bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors shadow-md"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Ruang Meeting</h1>
            <p className="text-sm text-gray-500">Ruang Meeting</p>
          </div>
        </div>

        <Link
          to="/booking-meeting"
          className="flex items-center space-x-2 bg-teal-600 text-white px-5 py-2.5 rounded-lg hover:bg-teal-700 transition-colors shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span className="font-medium">Pesan Ruangan</span>
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-500">Loading data...</div>
      ) : (
        <ReservationTable data={reservations} totalRecords={reservations.length} />
      )}
    </div>
  );
};

export default MeetingRoomPage;
