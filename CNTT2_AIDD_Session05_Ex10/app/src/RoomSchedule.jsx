import {useEffect, useState} from 'react';

const WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const weekday = WEEKDAYS[date.getDay()];
  const dd = String(day).padStart(2, '0');
  const mm = String(month).padStart(2, '0');
  return `${weekday}, ${dd}/${mm}`;
}

export default function RoomSchedule() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedRoomId, setSelectedRoomId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([fetch('/api/rooms'), fetch('/api/bookings')])
      .then(([roomsResponse, bookingsResponse]) => {
        if (!roomsResponse.ok) throw new Error('Không tải được danh sách phòng');
        if (!bookingsResponse.ok) throw new Error('Không tải được danh sách lịch đặt');
        return Promise.all([roomsResponse.json(), bookingsResponse.json()]);
      })
      .then(([roomData, bookingData]) => {
        if (active) {
          setRooms(roomData);
          setBookings(bookingData);
          setSelectedRoomId(roomData.length > 0 ? String(roomData[0].id) : '');
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <p className="status-text">Đang tải phòng và lịch đặt...</p>;
  }

  if (error) {
    return <p className="error-text">{error}</p>;
  }

  if (rooms.length === 0) {
    return <div className="empty-state"><p>Chưa có phòng họp nào.</p></div>;
  }

  const selectedRoom = rooms.find((room) => String(room.id) === selectedRoomId);
  const roomBookings = bookings
    .filter((booking) => String(booking.roomId) === selectedRoomId)
    .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));

  return (
    <section aria-label="Lịch đặt theo phòng">
      <label htmlFor="schedule-room">Chọn phòng họp</label>
      <select
        id="schedule-room"
        value={selectedRoomId}
        onChange={(event) => setSelectedRoomId(event.target.value)}
      >
        {rooms.map((room) => (
          <option key={room.id} value={room.id}>{room.name}</option>
        ))}
      </select>
      {roomBookings.length === 0 ? (
        <div className="empty-state">
          <p>Chưa có lịch đặt cho {selectedRoom?.name}.</p>
        </div>
      ) : (
        <div className="booking-list">
          {roomBookings.map((booking) => (
            <article key={booking.id} className="booking-card">
              <div className="booking-info">
                <h2 className="booking-title">{booking.title}</h2>
                <p className="booking-room">Người đặt: {booking.owner}</p>
                <p className="booking-time">
                  {formatDate(booking.date)} · {booking.startTime}–{booking.endTime}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
