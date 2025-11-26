import React, { useState } from 'react';
import { formatDate, formatTimeRange } from '../utils/format';

interface ReservationTableProps {
  data: any[];
  totalRecords: number;
}

const ReservationTable: React.FC<ReservationTableProps> = ({ data, totalRecords }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const totalPages = Math.ceil(totalRecords / pageSize);

  const startIndex = (currentPage - 1) * pageSize;
  const paginatedData = data.slice(startIndex, startIndex + pageSize);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-white border-b-2 border-gray-200">
              <th className="px-6 py-4">UNIT</th>
              <th className="px-6 py-4">RUANG MEETING</th>
              <th className="px-6 py-4">KAPASITAS</th>
              <th className="px-6 py-4">TANGGAL RAPAT</th>
              <th className="px-6 py-4">WAKTU</th>
              <th className="px-6 py-4">JUMLAH PESERTA</th>
              <th className="px-6 py-4">JENIS KONSUMSI</th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-100">
            {paginatedData.map((row, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-5">{row.unit}</td>
                <td className="px-6 py-5">{row.Room?.name}</td>
                <td className="px-6 py-5">{row.Room?.capacity} Orang</td>
                <td className="px-6 py-5">{formatDate(row.date)}</td>
                <td className="px-6 py-5">{formatTimeRange(row.start_time, row.end_time)}</td>
                <td className="px-6 py-5">{row.participants} Orang</td>
                <td className="px-6 py-5">
                  {Array.isArray(row.consumption_type) ? (
                    row.consumption_type.join(', ')
                  ) : (
                    row.consumption_type
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex justify-between items-center px-6 py-4 bg-white border-t border-gray-200">
        <span className="text-sm text-gray-600">
          Showing <span className="font-semibold">{paginatedData.length}</span> of{" "}
          <span className="font-semibold">{totalRecords}</span>
        </span>

        <div className="flex space-x-1">
          <button 
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50"
          >
            &lt; Back
          </button>

          {[...Array(totalPages)].map((_, i) => {
            const page = i + 1;
            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1 text-sm border rounded ${
                  page === currentPage 
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-gray-300 hover:bg-gray-50'
                }`}
              >
                {page}
              </button>
            );
          })}

          <button 
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50"
          >
            Next &gt;
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReservationTable;
