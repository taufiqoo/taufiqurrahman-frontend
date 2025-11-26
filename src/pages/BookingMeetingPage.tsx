import React, { useEffect, useState } from "react";
import { Calendar, ChevronLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Room {
  id: number;
  name: string;
  capacity: number;
}

const BookingMeetingPage = () => {
  const navigate = useNavigate();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loadingRooms, setLoadingRooms] = useState(true);

  const [unit, setUnit] = useState("");
  const [roomId, setRoomId] = useState("");
  const [capacity, setCapacity] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [participants, setParticipants] = useState("");
  const [consumption, setConsumption] = useState<string[]>([]);
  const [nominal, setNominal] = useState("");

  const timeOptions = Array.from({ length: 24 * 2 }).map((_, index) => {
    const hour = Math.floor(index / 2);
    const minute = index % 2 === 0 ? "00" : "30";
    return `${hour.toString().padStart(2, "0")}:${minute}`;
  });

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/list-rooms");
        const json = await res.json();
        setRooms(json.rooms || []);
      } catch (err) {
        console.error("Failed to load rooms:", err);
        setRooms([]);
      } finally {
        setLoadingRooms(false);
      }
    };

    fetchRooms();
  }, []);

  const handleRoomChange = (value: string) => {
    setRoomId(value);
    const room = rooms.find((r) => r.id.toString() === value);
    if (room) {
      setCapacity(room.capacity.toString());
    }
  };

  const handleConsumptionChange = (value: string) => {
    setConsumption((prev) =>
      prev.includes(value) ? prev.filter((c) => c !== value) : [...prev, value]
    );
  };

  const handleSubmit = async () => {
    const payload = {
      unit,
      date,
      start_time: startTime + ":00",
      end_time: endTime + ":00",
      participants: Number(participants),
      consumption_type: consumption, // sekarang array
      nominal: Number(nominal),
      room_id: Number(roomId),
    };

    console.log("PAYLOAD:", payload);

    const res = await fetch("http://localhost:3000/api/create-meeting", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const json = await res.json();
    alert(json.message);


    if (json.success) {
      alert("Berhasil membuat booking!");
      navigate("/");
    } else {
      alert(json.message || "Gagal membuat booking");
    }
  };

  return (
    <div className="p-6 md:p-8 w-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <Link to="/" className="w-12 h-12 flex items-center justify-center bg-teal-600 rounded-lg hover:bg-teal-700 transition-colors shadow-md">
            <ChevronLeft className="w-5 h-5 text-white" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Ruang Meeting</h1>
            <p className="text-sm text-gray-500">Form Booking Ruangan</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-6 md:p-8">
        <h2 className="text-lg font-semibold mb-4">Informasi Ruang Meeting</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="text-sm font-medium">Unit</label>
            <input className="mt-1 w-full border rounded-md p-2 text-sm" placeholder="Masukan Nama Unit" value={unit} onChange={(e) => setUnit(e.target.value)} />
          </div>

          <div>
            <label className="text-sm font-medium">Pilihan Ruangan Meeting</label>
            <Select onValueChange={handleRoomChange} value={roomId}>
              <SelectTrigger className="w-full mt-1">
                <SelectValue placeholder="Pilih Ruangan Meeting" />
              </SelectTrigger>
              <SelectContent>
                {!loadingRooms && rooms.map((room) => (
                  <SelectItem key={room.id} value={room.id.toString()}>
                    {room.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium">Kapasitas Ruangan</label>
            <input disabled className="mt-1 w-full border rounded-md p-2 bg-gray-100 text-sm" value={capacity} placeholder="Kapasitas Ruangan" />
          </div>
        </div>

        <h2 className="text-lg font-semibold mb-4">Informasi Rapat</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div>
            <label className="text-sm font-medium">Tanggal Rapat *</label>
            <div className="relative mt-1">
              <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
              <input type="date" className="w-full border rounded-md p-2 pl-10 text-sm" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Pilihan Waktu Mulai</label>
            <Select value={startTime} onValueChange={setStartTime}>
              <SelectTrigger className="w-full mt-1">
                <SelectValue placeholder="Waktu Mulai" />
              </SelectTrigger>
              <SelectContent>
                {timeOptions.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium">Waktu Selesai</label>
            <Select value={endTime} onValueChange={setEndTime}>
              <SelectTrigger className="w-full mt-1">
                <SelectValue placeholder="Waktu Selesai" />
              </SelectTrigger>
              <SelectContent>
                {timeOptions.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div>
            <label className="text-sm font-medium">Jumlah Peserta</label>
            <input type="number" className="mt-1 w-full border rounded-md p-2 text-sm" placeholder="Masukan jumlah peserta" value={participants} onChange={(e) => setParticipants(e.target.value)} />
          </div>
        </div>

        <div className="mb-6">
          <label className="text-sm font-medium">Jenis Konsumsi</label>
          <div className="flex flex-col mt-2 space-y-2 text-sm">
            {["Snack Siang", "Makan Siang", "Snack Sore"].map((item) => (
              <label key={item} className="flex items-center gap-2">
                <input type="checkbox" checked={consumption.includes(item)} onChange={() => handleConsumptionChange(item)} />
                {item}
              </label>
            ))}
          </div>
        </div>

        <div className="mb-10">
          <label className="text-sm font-medium">Nominal Konsumsi</label>
          <div className="flex mt-1">
            <span className="px-3 py-2 bg-gray-200 rounded-l-md text-gray-700 text-sm border border-r-0">Rp</span>
            <input type="number" className="w-full border rounded-r-md p-2 text-sm" value={nominal} onChange={(e) => setNominal(e.target.value)} />
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <Link to="/" className="px-6 py-2 rounded-md bg-red-100 text-red-600 font-medium">Batal</Link>
          <button onClick={handleSubmit} className="px-6 py-2 rounded-md bg-teal-700 text-white font-medium">Simpan</button>
        </div>
      </div>
    </div>
  );
};

export default BookingMeetingPage;
