import {useState} from 'react';

export default function BookingForm({rooms, initialRoomId, onBack}) {
  const [form, setForm] = useState({
    roomId: String(initialRoomId),
    owner: '',
    title: '',
    date: '',
    startTime: '',
    endTime: '',
  });
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const submit = async (event) => {
    event.preventDefault();
    if (form.endTime <= form.startTime) {
      setMessage('Giờ kết thúc phải sau giờ bắt đầu.');
      return;
    }

    setIsSubmitting(true);
    setMessage('');
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify({...form, roomId: Number(form.roomId)}),
      });
      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error('API trả về phản hồi không hợp lệ.');
      }
      if (!response.ok) {
        throw new Error(result.error || `Không thể đặt phòng (HTTP ${response.status}).`);
      }
      setMessage('Đã đặt phòng.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Không thể kết nối API để đặt phòng.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section>
      <button type="button" className="btn-secondary back-btn" onClick={onBack}>Quay lại danh sách</button>
      <form onSubmit={submit}>
        <label>
          Phòng
          <select {...field('roomId')} required>
            {rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}
          </select>
        </label>
        <label>Người đặt <input {...field('owner')} required /></label>
        <label>Nội dung <input {...field('title')} required /></label>
        <label>Ngày <input type="date" {...field('date')} required /></label>
        <label>Từ <input type="time" {...field('startTime')} required /></label>
        <label>Đến <input type="time" {...field('endTime')} required /></label>
        <button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Đang gửi...' : 'Đặt phòng'}</button>
        {message && <p className={message === 'Đã đặt phòng.' ? 'status-text' : 'error-text'} role="status">{message}</p>}
      </form>
    </section>
  );
}
