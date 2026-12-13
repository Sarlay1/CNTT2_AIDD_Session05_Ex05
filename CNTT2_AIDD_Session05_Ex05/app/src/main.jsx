import {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import Rooms from './Rooms.jsx';
import './styles.css';

function App() {
  const [screen, setScreen] = useState('rooms');
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedRoomId, setSelectedRoomId] = useState(null);

  useEffect(() => {
    let active = true;
    fetch('/api/rooms')
      .then((response) => {
        if (!response.ok) throw new Error(`Không tải được danh sách phòng (HTTP ${response.status}).`);
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error('API trả về danh sách phòng không hợp lệ.');
        if (active) setRooms(data);
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError instanceof Error ? requestError.message : 'Không thể kết nối API để tải phòng.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleBookRoom = (roomId) => {
    setSelectedRoomId(roomId);
    setScreen('book');
  };

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>{screen === 'rooms' ? 'Phòng họp' : 'Đặt phòng'}</h1>
      </header>
      {loading ? (
        <p className="status-text">Đang tải danh sách phòng...</p>
      ) : error ? (
        <p className="error-text" role="alert">{error}</p>
      ) : screen === 'rooms' ? (
        <Rooms rooms={rooms} onBookRoom={handleBookRoom} />
      ) : (
        <BookingForm
          rooms={rooms}
          initialRoomId={selectedRoomId}
          onBack={() => setScreen('rooms')}
        />
      )}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
