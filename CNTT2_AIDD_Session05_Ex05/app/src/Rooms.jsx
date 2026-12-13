export default function Rooms({rooms, onBookRoom}) {
  return (
    <section aria-label="Danh sách phòng họp">
      {rooms.length === 0 ? (
        <p className="status-text">Chưa có phòng họp.</p>
      ) : (
        <div className="room-grid">
          {rooms.map((room) => (
          <article key={room.id} className="room-card">
            <div className="room-card-info">
              <h2 className="room-name">{room.name}</h2>
              <p className="room-capacity">Sức chứa: {room.capacity} người</p>
            </div>
            <button type="button" className="btn-primary room-book-btn" onClick={() => onBookRoom(room.id)}>
              Đặt phòng
            </button>
          </article>
          ))}
        </div>
      )}
    </section>
  );
}
