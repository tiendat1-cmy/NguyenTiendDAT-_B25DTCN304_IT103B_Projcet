const movies = JSON.parse(localStorage.getItem('movies')) || [];
  const movieId = localStorage.getItem('selectedMovieId');
  const movie = movies.find(m => m.id == movieId) || {
    titleVi: 'Avengers: Doomsday',
    genres: 'Hành động, Viễn tưởng',
    duration: 148,
    ticketPrice: 90000
  };
 
  const PRICE_STANDARD = movie.ticketPrice || 90000;
  const PRICE_VIP = Math.round(PRICE_STANDARD * 1.4);
 
  const times = ['10:00', '12:30', '15:00', '17:45', '20:15', '22:30'];
  const takenSeats = new Set(['A3','A5','B2','B7','C1','C4','D3','D6','E2','E5','F4','G1','G6']);
  const vipRows = ['E','F','G'];
  const rows = ['A','B','C','D','E','F','G'];
  const cols = 8;
 
  let selectedTime = times[0];
  let selectedSeats = new Set();
 
  // ============================================================
  // Render thông tin phim
  // ============================================================
  document.getElementById('movieTitle').textContent = movie.titleVi;
 
  const genreArr = (movie.genres || '').split(',');
  const tagsEl = document.getElementById('movieTags');
  genreArr.forEach(g => {
    const span = document.createElement('span');
    span.className = 'tag';
    span.textContent = g.trim();
    tagsEl.appendChild(span);
  });
 
  document.getElementById('movieDuration').innerHTML =
    `Thời lượng: <span>${movie.duration} phút</span> &nbsp;|&nbsp; CGV Vincom`;
 
  // ============================================================
  // Suất chiếu
  // ============================================================
  function initTimes() {
    const row = document.getElementById('timeRow');
    times.forEach((t, i) => {
      const btn = document.createElement('button');
      btn.className = 'time-btn' + (i === 0 ? ' active' : '');
      btn.textContent = t;
      btn.onclick = () => {
        selectedTime = t;
        document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      };
      row.appendChild(btn);
    });
  }
 
  // ============================================================
  // Sơ đồ ghế
  // ============================================================
  function buildSeats() {
    const map = document.getElementById('seatMap');
    map.innerHTML = '';
    rows.forEach(r => {
      const rowDiv = document.createElement('div');
      rowDiv.className = 'seat-row';
 
      const lbl = document.createElement('div');
      lbl.className = 'row-label';
      lbl.textContent = r;
      rowDiv.appendChild(lbl);
 
      for (let c = 1; c <= cols; c++) {
        if (c === 5) {
          const a = document.createElement('div');
          a.className = 'aisle';
          rowDiv.appendChild(a);
        }
        const id = r + c;
        const seat = document.createElement('button');
        const isVip = vipRows.includes(r);
        const isTaken = takenSeats.has(id);
        seat.className = 'seat ' + (isTaken ? 'taken' : isVip ? 'vip' : 'standard');
        seat.title = `${id}${isVip ? ' (VIP - ' + PRICE_VIP.toLocaleString('vi-VN') + 'đ)' : ' (' + PRICE_STANDARD.toLocaleString('vi-VN') + 'đ)'}`;
        if (!isTaken) {
          seat.onclick = () => toggleSeat(id, seat, isVip);
        }
        rowDiv.appendChild(seat);
      }
      map.appendChild(rowDiv);
    });
  }
 
  function toggleSeat(id, el, isVip) {
    if (selectedSeats.has(id)) {
      selectedSeats.delete(id);
      el.classList.remove('selected');
      el.classList.add(isVip ? 'vip' : 'standard');
    } else {
      selectedSeats.add(id);
      el.classList.add('selected');
    }
    updateSummary();
  }
 
  function seatPrice(id) {
    return vipRows.includes(id[0]) ? PRICE_VIP : PRICE_STANDARD;
  }
 
  function updateSummary() {
    const seats = [...selectedSeats].sort();
    const total = seats.reduce((s, id) => s + seatPrice(id), 0);
    document.getElementById('seatList').textContent = seats.length ? seats.join(', ') : 'Chưa chọn ghế';
    document.getElementById('totalPrice').textContent = total.toLocaleString('vi-VN') + 'đ';
    document.getElementById('payBtn').disabled = seats.length === 0;
  }
 
  // ============================================================
  // Thanh toán
  // ============================================================
  function openPayment() {
    const seats = [...selectedSeats].sort();
    const total = seats.reduce((s, id) => s + seatPrice(id), 0);
    document.getElementById('conf-movie').textContent = movie.titleVi;
    document.getElementById('conf-time').textContent = selectedTime;
    document.getElementById('conf-seats').textContent = seats.join(', ');
    document.getElementById('conf-total').textContent = total.toLocaleString('vi-VN') + 'đ';
    document.getElementById('payOverlay').classList.add('open');
  }
 
  function closePayment() {
    document.getElementById('payOverlay').classList.remove('open');
  }
 
  function confirmPay() {
    closePayment();
    const seats = [...selectedSeats].sort();
    const total = seats.reduce((s, id) => s + seatPrice(id), 0);
    showToast('Đặt vé thành công!', `Ghế ${seats.join(', ')} — ${total.toLocaleString('vi-VN')}đ`);
    selectedSeats.clear();
    buildSeats();
    updateSummary();
  }
 
  // ============================================================
  // Toast
  // ============================================================
  function showToast(title, msg) {
    const wrap = document.getElementById('toastWrap');
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = `
      <div class="toast-icon">✔</div>
      <div>
        <div class="toast-title">${title}</div>
        <div class="toast-msg">${msg}</div>
      </div>
      <div class="toast-x" onclick="this.parentElement.remove()">✕</div>
    `;
    wrap.appendChild(t);
    setTimeout(() => t && t.remove(), 4000);
  }
 
  // ============================================================
  // Init
  // ============================================================
  initTimes();
  buildSeats();