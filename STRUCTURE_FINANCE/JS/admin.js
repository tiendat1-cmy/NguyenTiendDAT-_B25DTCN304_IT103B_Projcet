// totas
const showToast = (title, message, type = "success") => {
  const container = document.getElementById("toast");
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  const icon =
    type === "success"
      ? "fa-circle-check"
      : type === "error"
        ? "fa-circle-xmark"
        : "fa-circle-info";
  toast.innerHTML = `
    <div class="toast-icon"><i class="fa-solid ${icon}"></i></div>
    <div class="toast-content"><strong>${title}</strong><p>${message}</p></div>
    <span class="toast-close">&times;</span>`;
  container.appendChild(toast);
  toast.querySelector(".toast-close").onclick = () => toast.remove();
  setTimeout(() => toast.remove(), 1000);
};
// đăng xuất
const openLogoutModal = () =>
  document.getElementById("logoutModal").classList.remove("hidden");
const closeLogoutModal = () =>
  document.getElementById("logoutModal").classList.add("hidden");
const confirmLogout = () => {
  localStorage.removeItem("currentUser");
  closeLogoutModal();
  showToast("Thành công", "Đăng xuất thành công 👋", "success");
  setTimeout(() => (window.location.href = "./login.html"), 1000);
};
// phim
const defaultMovies = [
  {
    id: 1,
    title: "Dune: Hành Tinh Cát - Phần 2",
    titleVi: "Dune: Hành Tinh Cát - Phần 2",
    genres: "Hành động,Viễn tưởng",
    duration: 166,
    releaseDate: "01/03/2024",
    status: 1,
    ticketPrice: 120000,
    posterUrl:
      "https://m.media-amazon.com/images/M/MV5BN2QyZGU4ZDctOWMzMy00NTc5LThlOGQtODhmNDI1NmY5YzAwXkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_.jpg",
    description:
      "Tiếp nối hành trình của Paul Atreides khi anh liên minh với người Fremen và dẫn dắt cuộc chiến chống lại kẻ thù đã tiêu diệt gia đình anh.",
    isHot: true,
  },
  {
    id: 2,
    title: "Kung Fu Panda 4",
    titleVi: "Kung Fu Panda 4",
    genres: "Hoạt hình,Hài",
    duration: 94,
    releaseDate: "08/03/2024",
    status: 1,
    ticketPrice: 100000,
    posterUrl:
      "https://m.media-amazon.com/images/M/MV5BYjdjNjI2YWUtMWNmZC00ZjNhLWJhZDktYmVhNmVjOTRmOWQxXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_.jpg",
    description:
      "Po bắt đầu hành trình mới để tìm người kế nhiệm mình làm Chiến Binh Rồng trong khi đối mặt với một mối đe dọa mới.",
    isHot: false,
  },
  {
    id: 3,
    title: "Godzilla x Kong: Đế Chế Mới",
    titleVi: "Godzilla x Kong: Đế Chế Mới",
    genres: "Hành động,Viễn tưởng",
    duration: 115,
    releaseDate: "29/03/2024",
    status: 1,
    ticketPrice: 120000,
    posterUrl:
      "https://m.media-amazon.com/images/M/MV5BNjY1OTkwNDMtZGRiOS00MDI3LWJhZGMtNzFjNDI3ZGNhOWNlXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_.jpg",
    description:
      "Godzilla và Kong hợp lực để đối mặt với một mối đe dọa khổng lồ ẩn trong lòng trái đất.",
    isHot: true,
  },
  {
    id: 4,
    title: "Mai",
    titleVi: "Mai",
    genres: "Tâm lý,Tình cảm",
    duration: 131,
    releaseDate: "10/02/2024",
    status: 0,
    ticketPrice: 90000,
    posterUrl:
      "https://cinema.momocdn.net/img/51766330826251952-Mai_600x800.png",
    description:
      "Câu chuyện tình yêu đầy cảm xúc giữa hai con người ở hai thế hệ khác nhau.",
    isHot: false,
  },
  {
    id: 5,
    title: "Exhuma: Quật Mộ Trùng Ma",
    titleVi: "Exhuma: Quật Mộ Trùng Ma",
    genres: "Kinh dị,Bí ẩn",
    duration: 134,
    releaseDate: "15/03/2024",
    status: 1,
    ticketPrice: 110000,
    posterUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjvXB2ucikALDWKlXYlgxKCs3-2eaEdwOF1A&s",
    description:
      "Một nhóm thầy phong thủy và pháp sư vô tình khai quật một ngôi mộ cổ, giải phóng thế lực tà ác.",
    isHot: true,
  },
];

if (
  !localStorage.getItem("movies") ||
  JSON.parse(localStorage.getItem("movies")).length === 0
) {
  localStorage.setItem("movies", JSON.stringify(defaultMovies));
}
let movies = JSON.parse(localStorage.getItem("movies"));

// chung màu
const statusToText = (s) =>
  s === 1 ? "Đang chiếu" : s === 2 ? "Sắp chiếu" : "Đã chiếu";
const textToStatus = (t) =>
  t === "Đang chiếu" ? 1 : t === "Sắp chiếu" ? 2 : 0;
const getTodayStr = () => new Date().toISOString().split("T")[0];
const formatMoney = (n) => Number(n).toLocaleString("vi-VN") + "đ";

const toInputDate = (d) => {
  if (!d) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
  const [dd, mm, yy] = d.split("/");
  return `${yy}-${mm}-${dd}`;
};
const toDisplayDate = (d) => {
  if (!d) return "";
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(d)) return d;
  const [y, m, dd] = d.split("-");
  return `${dd}/${m}/${y}`;
};
const getStatusClass = (s) => {
  const t = typeof s === "number" ? statusToText(s) : s;
  return t === "Đang chiếu" ? "green" : t === "Sắp chiếu" ? "yellow" : "gray";
};
// mẫu vé
const defaultTickets = [
  {
    id: 1001,
    ticketCode: "VE-1001",
    customerName: "Nguyễn Văn A",
    customerPhone: "0987654321",
    movieId: 1,
    movieTitle: "Dune: Hành Tinh Cát - Phần 2",
    showDate: "2026-03-15",
    showTime: "10:00",
    seats: ["F12", "F13"],
    seatCount: 2,
    pricePerSeat: 120000,
    totalAmount: 240000,
    paymentMethod: 0,
    paymentStatus: true,
    statusDisplay: "Đã Thanh Toán",
    note: "Khách yêu cầu ghế gần lối đi",
    createdAt: "2026-03-10T14:30:00Z",
  },
  {
    id: 1002,
    ticketCode: "VE-1002",
    customerName: "Trần Thị B",
    customerPhone: "0912654321",
    movieId: 4,
    movieTitle: "Mai",
    showDate: "2026-03-16",
    showTime: "13:30",
    seats: ["G5"],
    seatCount: 1,
    pricePerSeat: 90000,
    totalAmount: 90000,
    paymentMethod: 1,
    paymentStatus: false,
    statusDisplay: "Chờ xử lý",
    note: "",
    createdAt: "2026-03-11T09:15:00Z",
  },
  {
    id: 1003,
    ticketCode: "VE-1003",
    customerName: "Lê Văn C",
    customerPhone: "0905654321",
    movieId: 2,
    movieTitle: "Kung Fu Panda 4",
    showDate: "2026-03-17",
    showTime: "19:00",
    seats: ["H10", "H11", "H12"],
    seatCount: 3,
    pricePerSeat: 100000,
    totalAmount: 300000,
    paymentMethod: 2,
    paymentStatus: true,
    statusDisplay: "Đã Thanh Toán",
    note: "Combo bắp nước tặng kèm",
    createdAt: "2026-03-12T16:16:45Z",
  },
  {
    id: 1004,
    ticketCode: "VE-1004",
    customerName: "Phạm Minh D",
    customerPhone: "0853654321",
    movieId: 5,
    movieTitle: "Exhuma: Quật Mộ Trùng Ma",
    showDate: "2026-03-14",
    showTime: "21:45",
    seats: ["E8"],
    seatCount: 1,
    pricePerSeat: 110000,
    totalAmount: 110000,
    paymentMethod: 0,
    paymentStatus: false,
    statusDisplay: "Đã hủy",
    note: "Khách hủy do bận đột xuất",
    createdAt: "2026-03-13T11:20:00Z",
  },
  {
    id: 1005,
    ticketCode: "VE-1005",
    customerName: "Hoàng Yến E",
    customerPhone: "0977654321",
    movieId: 3,
    movieTitle: "Godzilla x Kong: Đế Chế Mới",
    showDate: "2026-03-18",
    showTime: "09:15",
    seats: ["D4", "D5"],
    seatCount: 2,
    pricePerSeat: 120000,
    totalAmount: 240000,
    paymentMethod: 0,
    paymentStatus: false,
    statusDisplay: "Chờ xử lý",
    note: "Chờ xác nhận thanh toán chuyển khoản",
    createdAt: "2026-03-02T08:50:00Z",
  },
];
if (!localStorage.getItem("tickets")) {
  localStorage.setItem("tickets", JSON.stringify(defaultTickets));
}
let tickets = JSON.parse(localStorage.getItem("tickets"));
// phim - vé  phân trang
let currentPage = 1;
const perPage = 5;
let filteredMovies = [];
let currentFilter = "all";
let currentSearch = "";

const renderPagination = () => {
  const totalPages = Math.ceil(filteredMovies.length / perPage);
  const paginationContainer = document.querySelector("#moviePage .pagination");
  const showingText = document.querySelector("#moviePage .showing-text");
  if (!paginationContainer) return;
  const start =
    filteredMovies.length === 0 ? 0 : (currentPage - 1) * perPage + 1;
  const end = Math.min(currentPage * perPage, filteredMovies.length);
  if (showingText)
    showingText.innerHTML = `Hiển thị <b>${filteredMovies.length === 0 ? 0 : end - start + 1}</b> trên <b>${filteredMovies.length}</b> phim`;
  let html = `<span class="page ${currentPage === 1 ? "disabled" : ""}" onclick="changePage(${currentPage - 1})"><i class="fa-solid fa-chevron-left"></i></span>`;
  for (let i = 1; i <= totalPages; i++)
    html += `<span class="page ${i === currentPage ? "active" : ""}" onclick="changePage(${i})">${i}</span>`;
  if (totalPages === 0) html += `<span class="page active">1</span>`;
  html += `<span class="page ${currentPage === totalPages || totalPages === 0 ? "disabled" : ""}" onclick="changePage(${currentPage + 1})"><i class="fa-solid fa-chevron-right"></i></span>`;
  paginationContainer.innerHTML = html;
};

window.changePage = (page) => {
  const totalPages = Math.ceil(filteredMovies.length / perPage);
  if (page < 1 || page > Math.max(totalPages, 1)) return;
  currentPage = page;
  renderTable();
};

const applyFilterAndSearch = () => {
  filteredMovies = movies.filter((m) => {
    const matchFilter =
      currentFilter === "all" || String(m.status) === String(currentFilter);
    const title = (m.title || m.titleVi || "").toLowerCase();
    return matchFilter && title.includes(currentSearch.toLowerCase());
  });
  currentPage = 1;
  renderTable();
  updateFilterCounts();
};

const updateFilterCounts = () => {
  const counts = { all: movies.length, 1: 0, 2: 0, 0: 0 };
  movies.forEach((m) => {
    if (counts[m.status] !== undefined) counts[m.status]++;
  });
  const labels = {
    all: `Tất cả (${counts.all})`,
    1: `Đang chiếu (${counts[1]})`,
    2: `Sắp chiếu (${counts[2]})`,
    0: `Đã chiếu (${counts[0]})`,
  };
  document.querySelectorAll(".filter-item").forEach((el) => {
    const key = el.dataset.filter;
    if (key !== undefined && labels[key]) el.textContent = labels[key];
  });
};

const renderTable = () => {
  const tbody = document.querySelector("#moviePage table tbody");
  if (!tbody) return;
  tbody.innerHTML = "";
  const start = (currentPage - 1) * perPage;
  const paginatedMovies = filteredMovies.slice(start, start + perPage);
  if (paginatedMovies.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:30px;color:#888;">Không tìm thấy phim nào.</td></tr>`;
    renderPagination();
    return;
  }
  paginatedMovies.forEach((movie) => {
    const title = movie.title || movie.titleVi || "Không tên";
    const genres = movie.genres || movie.genre || "";
    const releaseDate = toDisplayDate(movie.releaseDate || movie.date || "");
    const posterUrl = movie.posterUrl || movie.poster || "";
    const genreHtml =
      typeof genres === "string" && genres
        ? genres
            .split(",")
            .map((g) => `<span>${g.trim()}</span>`)
            .join(" ")
        : "<span>Chưa rõ</span>";
    const posterHtml = posterUrl
      ? `<img src="${posterUrl}" class="movie-img" onerror="this.src='https://placehold.co/50x70/333/666?text=No+Img'">`
      : `<div style="width:50px;height:70px;background:#333;border-radius:6px;"></div>`;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${posterHtml}</td>
      <td>${title}</td>
      <td class="act">${genreHtml}</td>
      <td>${movie.duration || 0} phút</td>
      <td>${releaseDate}</td>
      <td><span class="status ${getStatusClass(movie.status)}">${statusToText(movie.status)}</span></td>
      <td class="actions">
        <i class="fa-solid fa-pen"   onclick="openMovieModal('edit',${movie.id})" title="Sửa"></i>
        <i class="fa-solid fa-trash" onclick="openDeleteModal(${movie.id},'${title.replace(/'/g, "\\'")}') " title="Xóa"></i>
      </td>`;
    tbody.appendChild(row);
  });
  renderPagination();
};
// validate phim
const validationRules = [
  {
    fieldId: "movieTitle",
    errorId: "err-title",
    validate: (v) =>
      !v.trim()
        ? "Tên phim không được để trống."
        : v.trim().length < 2
          ? "Tên phim phải có ít nhất 2 ký tự."
          : "",
  },
  {
    fieldId: "movieGenre",
    errorId: "err-genre",
    validate: (v) => (!v ? "Vui lòng chọn thể loại." : ""),
  },
  {
    fieldId: "movieDuration",
    errorId: "err-duration",
    validate: (v) =>
      !v
        ? "Thời lượng không được để trống."
        : isNaN(v) || Number(v) <= 0
          ? "Thời lượng phải là số dương."
          : "",
  },
  {
    fieldId: "movieDate",
    errorId: "err-date",
    validate: (v) => {
      if (!v) return "Vui lòng chọn ngày khởi chiếu.";
      if (v < getTodayStr())
        return "Ngày khởi chiếu không được nhỏ hơn ngày hiện tại.";
      return "";
    },
  },
  {
    fieldId: "moviePrice",
    errorId: "err-price",
    validate: (v) =>
      v === ""
        ? "Giá vé không được để trống."
        : Number(v) < 0
          ? "Giá vé không được âm."
          : "",
  },
  {
    fieldId: "movieStatus",
    errorId: "err-status",
    validate: (v) => (!v ? "Vui lòng chọn trạng thái." : ""),
  },
  {
    fieldId: "moviePoster",
    errorId: "err-poster",
    validate: (v) =>
      !v.trim()
        ? "Ảnh bìa không được để trống."
        : !/^https?:\/\/.+\.(png|jpg|jpeg|webp|gif|svg)/i.test(v.trim())
          ? "Ảnh bìa phải là link hợp lệ."
          : "",
  },
  {
    fieldId: "movieDesc",
    errorId: "err-desc",
    validate: (v) =>
      !v.trim()
        ? "Mô tả không được để trống."
        : v.trim().length < 10
          ? "Mô tả phải ít nhất 10 ký tự."
          : "",
  },
];

const setError = (errorId, message) => {
  const el = document.getElementById(errorId);
  if (!el) return;
  el.textContent = message;
  el.style.display = message ? "block" : "none";
  const rule = validationRules.find((r) => r.errorId === errorId);
  if (rule) {
    const input = document.getElementById(rule.fieldId);
    if (input) input.classList.toggle("input-error", !!message);
  }
};
const validateAll = () => {
  let valid = true;
  validationRules.forEach(({ fieldId, errorId, validate }) => {
    const val = document.getElementById(fieldId)?.value ?? "";
    const msg = validate(val);
    setError(errorId, msg);
    if (msg) valid = false;
  });
  return valid;
};
const attachLiveValidation = () => {
  validationRules.forEach(({ fieldId, errorId, validate }) => {
    const el = document.getElementById(fieldId);
    if (!el) return;
    const events = el.tagName === "SELECT" ? ["change"] : ["input", "blur"];
    events.forEach((evt) =>
      el.addEventListener(evt, () => setError(errorId, validate(el.value))),
    );
  });
};
const clearAllErrors = () => {
  validationRules.forEach(({ fieldId, errorId }) => {
    setError(errorId, "");
    document.getElementById(fieldId)?.classList.remove("input-error");
  });
};
// modal thêm và sửa
const movieModal = document.getElementById("movieModal");
let editingId = null;

const openMovieModal = (mode = "add", id = null) => {
  editingId = null;
  document.getElementById("movieForm").reset();
  clearAllErrors();
  document.getElementById("movieDate").min = getTodayStr();

  if (mode === "edit" && id !== null) {
    const movie = movies.find((m) => m.id == id);
    if (!movie) {
      showToast("Lỗi", "Không tìm thấy phim!", "error");
      return;
    }
    editingId = movie.id;
    document.getElementById("modalTitle").textContent = "Cập nhật phim";
    document.getElementById("modalSubmitBtn").textContent = "Lưu thay đổi";
    document.getElementById("movieTitle").value =
      movie.title || movie.titleVi || "";
    document.getElementById("movieGenre").value =
      movie.genres || movie.genre || "";
    document.getElementById("movieDuration").value = movie.duration || "";
    document.getElementById("movieDate").value = toInputDate(
      movie.releaseDate || movie.date || "",
    );
    document.getElementById("movieStatus").value = statusToText(movie.status);
    document.getElementById("moviePrice").value =
      movie.ticketPrice ?? movie.price ?? "";
    document.getElementById("moviePoster").value =
      movie.posterUrl || movie.poster || "";
    document.getElementById("movieDesc").value = movie.description || "";
  } else {
    document.getElementById("modalTitle").textContent = "Thêm Phim Mới";
    document.getElementById("modalSubmitBtn").textContent = "+ Thêm mới";
  }
  movieModal.classList.remove("hidden");
};

const closeMovieModal = () => {
  movieModal.classList.add("hidden");
  clearAllErrors();
  document.getElementById("movieForm").reset();
  editingId = null;
};

document.getElementById("movieForm").onsubmit = (e) => {
  e.preventDefault();
  if (!validateAll()) {
    showToast("Lỗi", "Vui lòng kiểm tra lại thông tin!", "error");
    return;
  }
  const data = {
    title: document.getElementById("movieTitle").value.trim(),
    titleVi: document.getElementById("movieTitle").value.trim(),
    genres: document.getElementById("movieGenre").value,
    duration: Number(document.getElementById("movieDuration").value),
    releaseDate: toDisplayDate(document.getElementById("movieDate").value),
    status: textToStatus(document.getElementById("movieStatus").value),
    ticketPrice: Number(document.getElementById("moviePrice").value),
    posterUrl: document.getElementById("moviePoster").value.trim(),
    description: document.getElementById("movieDesc").value.trim(),
    isHot: false,
  };
  if (editingId !== null) {
    const index = movies.findIndex((m) => m.id == editingId);
    if (index !== -1) {
      movies[index] = { ...movies[index], ...data };
      localStorage.setItem("movies", JSON.stringify(movies));
      showToast("Thành công", "Cập nhật phim thành công!", "success");
    }
  } else {
    const maxId = movies.reduce(
      (max, m) => Math.max(max, Number(m.id) || 0),
      0,
    );
    movies.push({ id: maxId + 1, ...data });
    localStorage.setItem("movies", JSON.stringify(movies));
    showToast("Thành công", "Thêm phim mới thành công!", "success");
  }
  closeMovieModal();
  applyFilterAndSearch();
};
// modal xóa phim
let deleteId = null;
const openDeleteModal = (id, title) => {
  deleteId = id;
  document.getElementById("deleteText").innerText =
    `Bạn có chắc muốn xóa phim "${title}" không? Hành động này không thể hoàn tác.`;
  document.getElementById("deleteModal").classList.remove("hidden");
};
const closeDeleteModal = (showNotify = false) => {
  document.getElementById("deleteModal").classList.add("hidden");
  deleteId = null;
  if (showNotify) {
    showToast("Thông báo", "Đã hủy thao tác!", "error");
  }
};
const confirmDelete = () => {
  movies = movies.filter((m) => m.id != deleteId);
  localStorage.setItem("movies", JSON.stringify(movies));
  showToast("Đã xóa", "Xóa phim thành công!", "error");
  closeDeleteModal();
  applyFilterAndSearch();
};
// đóng modal khi click nền
window.addEventListener("click", (e) => {
  if (e.target === movieModal) closeMovieModal();
  if (e.target === document.getElementById("logoutModal")) closeLogoutModal();
  if (e.target === document.getElementById("deleteModal")) closeDeleteModal();
  if (e.target === document.getElementById("ticketModal")) closeTicketModal();
  if (e.target === document.getElementById("deleteTicketModal"))
    closeDeleteTicketModal();
});
// menu switch
const moviePage = document.getElementById("moviePage");
const ticketPage = document.getElementById("ticketPage");
const menuMovie = document.getElementById("menu-movie");
const menuTicket = document.getElementById("menu-ticket");
const setActiveMenu = (el) =>
  document
    .querySelectorAll(".menu-item")
    .forEach((m) => m.classList.toggle("active", m === el));

menuMovie.onclick = () => {
  moviePage.style.display = "block";
  ticketPage.style.display = "none";
  setActiveMenu(menuMovie);
};
menuTicket.onclick = () => {
  moviePage.style.display = "none";
  ticketPage.style.display = "block";
  setActiveMenu(menuTicket);
  renderTickets();
};
// khởi động
document.addEventListener("DOMContentLoaded", () => {
  document
    .querySelector(".btn-add")
    .addEventListener("click", () => openMovieModal("add"));

  document.querySelectorAll(".filter-item").forEach((el) => {
    el.addEventListener("click", () => {
      document
        .querySelectorAll(".filter-item")
        .forEach((f) => f.classList.remove("active"));
      el.classList.add("active");
      currentFilter = el.dataset.filter ?? "all";
      applyFilterAndSearch();
    });
  });

  const searchInput = document.querySelector(".search-input");
  const clearBtn = document.querySelector(".clear-btn");

  let debounceTimer;

  // input search
  searchInput.addEventListener("input", (e) => {
    const value = e.target.value;

    // hiện nút X khi có chữ
    clearBtn.style.display = value ? "block" : "none";

    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {
      currentSearch = value;
      applyFilterAndSearch();
    }, 300);
  });

  // click nút X
  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    currentSearch = "";
    clearBtn.style.display = "none";

    applyFilterAndSearch(); // reset list
  });

  document.getElementById("ticketSearch")?.addEventListener("input", () => {
    ticketCurrentPage = 1;
    renderTickets();
  });

  attachLiveValidation();
  applyFilterAndSearch();
});

// giờ vé
const getShowtimesForMovie = () => {
  const base = ["08:30", "10:45", "13:15", "15:30", "18:00", "20:15", "22:30"];
  return base.map((t) => ({ time: t, date: getTodayStr() }));
};

const payStatusMap = {
  paid: { text: "Đã Thanh Toán", cls: "green" },
  pending: { text: "Chờ xử lý", cls: "yellow" },
  cancelled: { text: "Đã hủy", cls: "gray" },
};

const payStatusFromTicket = (t) => {
  if (t.statusDisplay === "Đã hủy") return "cancelled";
  if (t.paymentStatus === true) return "paid";
  return "pending";
};
// modal thêm và sửa vé
let editingTicketId = null;

// tất cả phim đang chiếu, không lọc bớt
const populateMovieSelect = () => {
  const sel = document.getElementById("ticketMovie");
  sel.innerHTML = '<option value="">Chọn phim đang chiếu...</option>';
  const dangChieu = movies;
  if (dangChieu.length === 0) {
    const opt = document.createElement("option");
    opt.disabled = true;
    opt.textContent = "Không có phim đang chiếu";
    sel.appendChild(opt);
    return;
  }
  dangChieu.forEach((m) => {
    const opt = document.createElement("option");
    opt.value = m.id;
    opt.dataset.price = m.ticketPrice || m.price || 90000;
    opt.textContent = m.title || m.titleVi;
    sel.appendChild(opt);
  });
};

window.onMovieChange = () => {
  const sel = document.getElementById("ticketMovie");
  const movieId = parseInt(sel.value);
  const stSel = document.getElementById("ticketShowtime");
  stSel.innerHTML = '<option value="">Chọn Suất</option>';
  if (!movieId) {
    updateTicketTotal();
    return;
  }
  // lấy suất chiếu, đánh dấu suất nào đã hết chỗ
  const allShowtimes = getShowtimesForMovie();
  allShowtimes.forEach((s) => {
    const val = `${s.date}|${s.time}`;
    // đếm ghế đã đặt cho suất này
    const bookedSeats = tickets
      .filter(
        (t) =>
          t.movieId == movieId &&
          t.showDate == s.date &&
          t.showTime == s.time &&
          t.statusDisplay !== "Đã hủy",
      )
      .flatMap((t) => t.seats || []);
    const opt = document.createElement("option");
    opt.value = val;
    opt.textContent = `${s.time} - ${toDisplayDate(s.date)}${bookedSeats.length > 0 ? ` (${bookedSeats.length} ghế đã đặt)` : ""}`;
    stSel.appendChild(opt);
  });
  updateTicketTotal();
};

const updateTicketTotal = () => {
  const sel = document.getElementById("ticketMovie");
  const pricePerSeat =
    parseInt(sel.options[sel.selectedIndex]?.dataset?.price) || 0;
  const seats = document
    .getElementById("ticketSeats")
    .value.split(",")
    .filter((s) => s.trim());
  const total = pricePerSeat * seats.length;
  document.getElementById("ticketTotalDisplay").textContent =
    total > 0 ? formatMoney(total) : "0đ";
  document.getElementById("seatCountDisplay").textContent = seats.length;
  const infoEl = document.getElementById("seatCountInfo");
  if (infoEl)
    infoEl.textContent = `${seats.length} vé x ${formatMoney(pricePerSeat)}`;
};

document
  .getElementById("ticketSeats")
  .addEventListener("input", updateTicketTotal);

const setMovieFieldsLocked = (locked) => {
  document.getElementById("ticketMovie").disabled = locked;
  document.getElementById("ticketShowtime").disabled = locked;
  const warning = document.getElementById("lockedWarning");
  if (warning) warning.classList.toggle("hidden", !locked);
};

const openTicketModal = (mode = "add", id = null) => {
  editingTicketId = null;
  document.getElementById("ticketForm").reset();
  populateMovieSelect();
  setMovieFieldsLocked(false);

  // reset badge
  const badge = document.getElementById("ticketCodeBadge");
  if (badge) {
    badge.classList.add("hidden");
    badge.textContent = "";
  }

  // reset tổng tiền
  document.getElementById("ticketTotalDisplay").textContent = "0đ";
  document.getElementById("seatCountDisplay").textContent = "0";
  const infoEl = document.getElementById("seatCountInfo");
  if (infoEl) infoEl.textContent = "0 vé x 0đ";

  // reset errors
  [
    "err-tcustomer",
    "err-tmovie",
    "err-tshowtime",
    "err-tseats",
    "err-tpaymethod",
  ].forEach((eid) => {
    const el = document.getElementById(eid);
    if (el) {
      el.textContent = "";
      el.style.display = "none";
    }
  });
  [
    "ticketCustomerName",
    "ticketMovie",
    "ticketShowtime",
    "ticketSeats",
    "ticketPayMethod",
  ].forEach((fid) => {
    document.getElementById(fid)?.classList.remove("input-error");
  });

  if (mode === "edit" && id !== null) {
    // ── sửa ──
    const t = tickets.find((tk) => tk.id == id);
    if (!t) {
      showToast("Lỗi", "Không tìm thấy vé!", "error");
      return;
    }
    editingTicketId = t.id;

    document.getElementById("ticketModalTitle").textContent =
      "Cập Nhật Thông Tin Vé";
    document.getElementById("ticketSubmitBtn").innerHTML =
      '<i class="fa-solid fa-save"></i> Lưu thay đổi';

    if (badge) {
      badge.textContent = `Mã vé: #${t.ticketCode || t.id}`;
      badge.classList.remove("hidden");
    }

    document.getElementById("ticketCustomerName").value = t.customerName || "";
    document.getElementById("ticketMovie").value = t.movieId || "";
    onMovieChange(); // populate suất chiếu

    const isPaid = t.paymentStatus === true && t.statusDisplay !== "Đã hủy";
    setMovieFieldsLocked(isPaid);

    // set suất chiếu sau khi dropdown đã render
    setTimeout(() => {
      if (t.showDate && t.showTime)
        document.getElementById("ticketShowtime").value =
          `${t.showDate}|${t.showTime}`;
      updateTicketTotal();
    }, 60);

    document.getElementById("ticketSeats").value = (t.seats || []).join(", ");
    document.getElementById("ticketPayStatus").value = payStatusFromTicket(t);
    document.getElementById("ticketPayMethod").value =
      t.paymentMethod !== undefined ? String(t.paymentMethod) : "";

    // ghi chú khi sửa
    const noteEl = document.getElementById("ticketNote");
    if (noteEl) noteEl.value = t.note || "";
  } else {
    // ── thêm ──
    document.getElementById("ticketModalTitle").textContent = "Thêm Mới Đặt Vé";
    document.getElementById("ticketSubmitBtn").innerHTML =
      '<i class="fa-solid fa-check"></i> Xác nhận đặt vé';
    document.getElementById("ticketPayMethod").value = "";

    // reset ghi chú khi thêm mới
    const noteEl = document.getElementById("ticketNote");
    if (noteEl) noteEl.value = "";
  }

  document.getElementById("ticketModal").classList.remove("hidden");
};

const closeTicketModal = () => {
  document.getElementById("ticketModal").classList.add("hidden");
  editingTicketId = null;
  setMovieFieldsLocked(false);
};
// validate vé
const validateTicket = () => {
  let valid = true;
  const checks = [
    {
      id: "ticketCustomerName",
      errId: "err-tcustomer",
      msg: "Tên khách hàng không được để trống.",
    },
    { id: "ticketMovie", errId: "err-tmovie", msg: "Vui lòng chọn phim." },
    {
      id: "ticketShowtime",
      errId: "err-tshowtime",
      msg: "Vui lòng chọn suất chiếu.",
    },
    {
      id: "ticketSeats",
      errId: "err-tseats",
      msg: "Ghế ngồi không được để trống.",
    },
    {
      id: "ticketPayMethod",
      errId: "err-tpaymethod",
      fn: (v) => (v === "" ? "Vui lòng chọn phương thức thanh toán." : ""),
    },
  ];

  checks.forEach(({ id, errId, msg, fn }) => {
    const el = document.getElementById(id);
    if (el?.disabled) return; // bỏ qua field bị khóa
    const val = el?.value.trim() || "";
    const errMsg = fn ? fn(val) : !val ? msg : "";
    const errEl = document.getElementById(errId);
    if (errEl) {
      errEl.textContent = errMsg;
      errEl.style.display = errMsg ? "block" : "none";
    }
    el?.classList.toggle("input-error", !!errMsg);
    if (errMsg) valid = false;
  });

  // kiểm tra ghế trùng từ localStorage
  const movieSel = document.getElementById("ticketMovie");
  if (valid && !movieSel.disabled) {
    const showtimeVal = document.getElementById("ticketShowtime").value;
    const movieId = parseInt(movieSel.value);
    const newSeats = document
      .getElementById("ticketSeats")
      .value.split(",")
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean);

    if (showtimeVal && newSeats.length > 0) {
      const [showDate, showTime] = showtimeVal.split("|");

      // đọc lại từ localStorage để luôn có dữ liệu mới nhất
      const freshTickets = JSON.parse(localStorage.getItem("tickets") || "[]");
      const takenSeats = freshTickets
        .filter(
          (t) =>
            t.movieId == movieId &&
            t.showDate == showDate &&
            t.showTime == showTime &&
            t.statusDisplay !== "Đã hủy" &&
            t.id != editingTicketId,
        )
        .flatMap((t) => t.seats || []);

      const conflict = newSeats.filter((s) => takenSeats.includes(s));
      if (conflict.length > 0) {
        const errEl = document.getElementById("err-tseats");
        if (errEl) {
          errEl.textContent = `Ghế ${conflict.join(", ")} đã được đặt cho suất này!`;
          errEl.style.display = "block";
        }
        document.getElementById("ticketSeats").classList.add("input-error");
        valid = false;
      }
    }
  }
  return valid;
};
// gửi vé
document.getElementById("ticketForm").onsubmit = (e) => {
  e.preventDefault();
  if (!validateTicket()) {
    showToast("Lỗi", "Vui lòng kiểm tra lại thông tin!", "error");
    return;
  }

  const movieSel = document.getElementById("ticketMovie");
  const isLocked = movieSel.disabled;
  const oldTicket = editingTicketId
    ? tickets.find((t) => t.id == editingTicketId)
    : null;

  const movieId = isLocked ? oldTicket?.movieId : parseInt(movieSel.value);
  const movieTitle = isLocked
    ? oldTicket?.movieTitle
    : movieSel.options[movieSel.selectedIndex].textContent;
  const pricePerSeat = isLocked
    ? oldTicket?.pricePerSeat || 90000
    : parseInt(movieSel.options[movieSel.selectedIndex].dataset.price) || 90000;

  let showDate, showTime;
  if (isLocked && oldTicket) {
    showDate = oldTicket.showDate;
    showTime = oldTicket.showTime;
  } else {
    [showDate, showTime] = document
      .getElementById("ticketShowtime")
      .value.split("|");
  }

  const seats = document
    .getElementById("ticketSeats")
    .value.split(",")
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean);
  const payStatusVal = document.getElementById("ticketPayStatus").value;
  const isPaid = payStatusVal === "paid";
  const isCancelled = payStatusVal === "cancelled";
  const noteEl = document.getElementById("ticketNote");

  const data = {
    customerName: document.getElementById("ticketCustomerName").value.trim(),
    movieId,
    movieTitle,
    showDate,
    showTime,
    seats,
    seatCount: seats.length,
    pricePerSeat,
    totalAmount: seats.length * pricePerSeat,
    paymentMethod: parseInt(document.getElementById("ticketPayMethod").value),
    paymentStatus: isPaid,
    statusDisplay: isCancelled
      ? "Đã hủy"
      : isPaid
        ? "Đã Thanh Toán"
        : "Chờ xử lý",
    //  Lấy ghi chú an toàn
    note: noteEl ? noteEl.value.trim() : "",
    createdAt: new Date().toISOString(),
  };

  if (editingTicketId !== null) {
    const idx = tickets.findIndex((t) => t.id == editingTicketId);
    if (idx !== -1) {
      tickets[idx] = { ...tickets[idx], ...data };
      localStorage.setItem("tickets", JSON.stringify(tickets));
      showToast("Thành công", "Cập nhật vé thành công!", "success");
    }
  } else {
    const maxId = tickets.reduce(
      (max, t) => Math.max(max, Number(t.id) || 0),
      0,
    );
    tickets.push({ id: maxId + 1, ticketCode: `VE-${maxId + 1001}`, ...data });
    localStorage.setItem("tickets", JSON.stringify(tickets));
    showToast("Thành công", "Đặt vé thành công!", "success");
  }

  closeTicketModal();
  renderTickets();
  updateTicketStats();
};
// render lại bảng vé
let filteredTickets = [];
let ticketCurrentPage = 1;
const ticketPerPage = 5;

const renderTickets = () => {
  const q = (
    document.getElementById("ticketSearch")?.value || ""
  ).toLowerCase();
  filteredTickets = tickets.filter(
    (t) =>
      (t.ticketCode || "").toLowerCase().includes(q) ||
      (t.customerName || "").toLowerCase().includes(q) ||
      (t.customerPhone || "").toLowerCase().includes(q),
  );
  const tbody = document.getElementById("ticketTbody");
  if (!tbody) return;
  tbody.innerHTML = "";
  const start = (ticketCurrentPage - 1) * ticketPerPage;
  const paged = filteredTickets.slice(start, start + ticketPerPage);
  if (paged.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:30px;color:#888;">Không có vé nào.</td></tr>`;
  } else {
    paged.forEach((t) => {
      const seatHtml = (t.seats || [])
        .map((s) => `<span class="seat-badge">${s}</span>`)
        .join(" ");
      const stKey = payStatusFromTicket(t);
      const stInfo = payStatusMap[stKey] || payStatusMap.pending;
      const row = document.createElement("tr");
      row.innerHTML = `
        <td class="code">${t.ticketCode || `#VE-${t.id}`}</td>
        <td>${t.customerName}<br><small style="color:#888;">${t.customerPhone || ""}</small></td>
        <td>${t.movieTitle}</td>
        <td>${t.showTime}<br><small style="color:#888;">${toDisplayDate(t.showDate)}</small></td>
        <td>${seatHtml}</td>
        <td>${formatMoney(t.totalAmount)}</td>
        <td><span class="status ${stInfo.cls}">${stInfo.text}</span></td>
        <td class="actions">
          <i class="fa-solid fa-pen"   onclick="openTicketModal('edit',${t.id})"></i>
          <i class="fa-solid fa-trash" onclick="openDeleteTicketModal(${t.id},'${(t.ticketCode || "").replace(/'/g, "\\'")}')"></i>
        </td>`;
      tbody.appendChild(row);
    });
  }
  renderTicketPagination();
  updateTicketStats();
};
// phân tranng vé 
const renderTicketPagination = () => {
  const total = filteredTickets.length;
  const totalPages = Math.ceil(total / ticketPerPage);
  const container = document.getElementById("ticketPagination");
  const showText = document.getElementById("ticketShowingText");
  const start = total === 0 ? 0 : (ticketCurrentPage - 1) * ticketPerPage + 1;
  const end = Math.min(ticketCurrentPage * ticketPerPage, total);
  if (showText)
    showText.innerHTML = `Hiển thị <b>${end - start +1 }</b> trên <b>${total}</b> vé`;
  let html = `<span class="page ${ticketCurrentPage === 1 ? "disabled" : ""}" onclick="changeTicketPage(${ticketCurrentPage - 1})"><i class="fa-solid fa-chevron-left"></i></span>`;
  for (let i = 1; i <= Math.max(totalPages, 1); i++)
    html += `<span class="page ${i === ticketCurrentPage ? "active" : ""}" onclick="changeTicketPage(${i})">${i}</span>`;
  html += `<span class="page ${ticketCurrentPage >= totalPages ? "disabled" : ""}" onclick="changeTicketPage(${ticketCurrentPage + 1})"><i class="fa-solid fa-chevron-right"></i></span>`;
  if (container) container.innerHTML = html;
};

window.changeTicketPage = (page) => {
  const totalPages = Math.ceil(filteredTickets.length / ticketPerPage);
  if (page < 1 || page > Math.max(totalPages, 1)) return;
  ticketCurrentPage = page;
  renderTickets();
};

const updateTicketStats = () => {
  const statTotal = document.getElementById("statTotal");
  const statRevenue = document.getElementById("statRevenue");
  const statPending = document.getElementById("statPending");
  if (statTotal) statTotal.textContent = tickets.length;
  if (statRevenue)
    statRevenue.textContent = formatMoney(
      tickets
        .filter((t) => t.paymentStatus)
        .reduce((s, t) => s + (t.totalAmount || 0), 0),
    );
  if (statPending)
    statPending.textContent = tickets.filter(
      (t) => !t.paymentStatus && t.statusDisplay !== "Đã hủy",
    ).length;
};
// xóa vé
let deleteTicketId = null;
const openDeleteTicketModal = (id, code) => {
  deleteTicketId = id;
  document.getElementById("deleteTicketText").textContent =
    `Bạn có chắc muốn hủy và xóa vé mã "${code}" không? Hành động này sẽ giải phóng ghế ngồi và không thể hoàn tác.`;
  document.getElementById("deleteTicketModal").classList.remove("hidden");
};
const closeDeleteTicketModal = (showNotify = false) => {
  document.getElementById("deleteTicketModal").classList.add("hidden");
  deleteTicketId = null;
  if (showNotify) {
    showToast("Thông báo", "Đã hủy thao tác!", "error");
  }
};
const confirmDeleteTicket = () => {
  tickets = tickets.filter((t) => t.id != deleteTicketId);
  localStorage.setItem("tickets", JSON.stringify(tickets));
  showToast("Đã xóa", "Xóa vé thành công!", "error");
  closeDeleteTicketModal();
  renderTickets();
};

