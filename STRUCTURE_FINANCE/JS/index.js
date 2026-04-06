const movies = [
  {
    id: 1,
    title: "Dune: Part Two",
    titleVi: "Dune: Hành Tinh Cát - Phần 2",
    genres: "Hành động, Viễn tưởng",
    duration: 166,
    releaseDate: "01/03/2024",
    status: 1,
    isHot: true,
    posterUrl:
      "https://cdn2.fptshop.com.vn/unsafe/Uploads/images/tin-tuc/168188/Originals/dune-2.jpg",
    description:
      "Tiếp nối phần trước, Paul Atreides hợp nhất với Fremen để trả thù gia tộc Harkonnen và đối mặt với số phận.",
    ticketPrice: 95000,
    trailerUrl: "https://www.youtube.com/watch?v=Way9Dexny3w",
  },
  {
    id: 2,
    title: "Kung Fu Panda 4",
    titleVi: "Kung Fu Panda 4",
    genres: "Hoạt hình, Hài",
    duration: 94,
    releaseDate: "08/03/2024",
    status: 1,
    isHot: false,
    posterUrl:
      "https://media.vov.vn/sites/default/files/styles/large/public/2024-03/lich-chieu-phim-kung-fu-panda-4-2.jpg",
    description:
      "Po tiếp tục hành trình trở thành Chiến binh Rồng, đối mặt với kẻ thù mới và tìm người kế nhiệm.",
    ticketPrice: 80000,
    trailerUrl: "https://www.youtube.com/watch?v=j6uOHHPkXk8",
  },
  {
    id: 3,
    title: "Godzilla x Kong: The New Empire",
    titleVi: "Godzilla x Kong: Đế Chế Mới",
    genres: "Hành động, Viễn tưởng",
    duration: 115,
    releaseDate: "29/03/2024",
    status: 2,
    isHot: false,
    posterUrl:
      "https://media.vov.vn/sites/default/files/styles/large/public/2021-03/godzilla-king-of-the-monsters-kong-skull-island-godzilla-vs-king-kong.jpg",
    description:
      "Godzilla và Kong hợp sức chống lại mối đe dọa mới từ lòng đất.",
    ticketPrice: 80000,
  },
  {
    id: 4,
    title: "Mai",
    titleVi: "Mai",
    genres: "Tâm lý, Tình cảm",
    duration: 131,
    releaseDate: "10/02/2024",
    status: 0,
    isHot: false,
    posterUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcxy1aaL0qY5V6F1hOnt2wClcFiULmdGJxgw&s",
    description:
      "Câu chuyện về một người phụ nữ mạnh mẽ đối mặt với những biến cố trong cuộc sống.",
    ticketPrice: 80000,
  },
  {
    id: 5,
    title: "Exhuma",
    titleVi: "Exhuma: Quật Mộ Trùng Ma",
    genres: "Kinh dị, Bí ẩn",
    duration: 134,
    releaseDate: "15/03/2024",
    status: 1,
    isHot: false,
    posterUrl:
      "https://media.vov.vn/sites/default/files/styles/large/public/2024-05/z5419862467217_bf7ff95042fca15bcc9cb73988d156c8.jpg",
    description:
      "Một nhóm chuyên gia phong thủy khai quật mộ cổ và đối mặt với lời nguyền đáng sợ.",
    ticketPrice: 80000,
    trailerUrl: "https://www.youtube.com/watch?v=j_6_wLF1pDg",
  },
];

localStorage.setItem("movies", JSON.stringify(movies));

// 1. - Phim nổi bật (ưu tiên isHot, sau đó status === 1 và carousel 

const storedMovies = JSON.parse(localStorage.getItem("movies"));


const heroTitle = document.getElementById("heroTitle");
const heroDesc = document.getElementById("heroDesc");
const heroSection = document.querySelector(".hero");
const dotsContainer = document.getElementById("heroDots");

const hotMovies = storedMovies.filter(
  (m) => m.isHot || m.status === 1
);

let currentIndex = 0;
let currentHeroMovie = null;

function renderHero(index) {
  const movie = hotMovies[index];

  heroSection.style.backgroundImage = `url('${movie.posterUrl}')`;
  heroSection.style.backgroundSize = "cover";
  heroSection.style.backgroundPosition = "center";

  heroTitle.textContent = movie.titleVi;
  heroDesc.textContent = movie.description;

  currentHeroMovie = movie;

  renderDots(index);
}

function renderDots(activeIndex) {
  dotsContainer.innerHTML = "";

  hotMovies.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.className = i === activeIndex ? "dot active" : "dot";

    dot.onclick = () => {
      currentIndex = i;
      renderHero(currentIndex);
    };

    dotsContainer.appendChild(dot);
  });
}

// auto slide
let interval = setInterval(() => {
  currentIndex = (currentIndex + 1) % hotMovies.length;
  renderHero(currentIndex);
}, 4000);

// pause khi hover (xịn hơn)
heroSection.onmouseenter = () => clearInterval(interval);
heroSection.onmouseleave = () => {
  interval = setInterval(() => {
    currentIndex = (currentIndex + 1) % hotMovies.length;
    renderHero(currentIndex);
  }, 4000);
};

// chạy lần đầu
renderHero(currentIndex);

// danh sách 4 phim chiếu
let isShowAll = false;

const netFilm = document.querySelector(".net-film");

function renderMovies() {
  if (!netFilm) return;

  netFilm.innerHTML = "";

  let moviesToShow = [];

  if (isShowAll) {
    moviesToShow = storedMovies;
  } else {
    const nowShowing = storedMovies.filter((m) => m.status === 1);

    moviesToShow =
      nowShowing.length >= 4
        ? nowShowing.slice(0, 4)
        : [
            ...nowShowing,
            ...storedMovies
              .filter((m) => m.status !== 1)
              .slice(0, 4 - nowShowing.length),
          ];
  }

  moviesToShow.forEach((movie) => {
    const card = document.createElement("div");
    card.className = "card-movie";

    card.innerHTML = `
      <img src="${movie.posterUrl}" 
           onerror="this.src='https://via.placeholder.com/300x450?text=No+Image'" />
      <div class="info">
        <div class="movie-name">${movie.titleVi}</div>
        <div class="meta">
          ⏱ ${movie.duration} phút • ${movie.genres}
        </div>
        <button class="btn-buytickets" onclick="buyTicket(${movie.id})">Mua Vé</button>
      </div>
    `;

    netFilm.appendChild(card);
  });
}

// chạy lần đầu
renderMovies();
//btn
const btnViewAll = document.getElementById("btnViewAll");

if (btnViewAll) {
  btnViewAll.onclick = (e) => {
    e.preventDefault();

    isShowAll = !isShowAll;

    renderMovies();

    btnViewAll.textContent = isShowAll ? "Thu gọn ←" : "Xem tất cả →";
     const comingSection = document.getElementById("comingSection");
    if (isShowAll) {
      comingSection.style.display = "block";
      renderComingMovies(); 
    } else {
      comingSection.style.display = "none";
    }
  };
}

// email
const btnSubmit = document.getElementById("btnSubmit");
const emailInput = document.getElementById("emailInput");
const errorMsg = document.querySelector(".error-message");
const successMsg = document.querySelector(".success-message");

if (btnSubmit) {
  btnSubmit.addEventListener("click", function () {
    const email = emailInput.value.trim();

    // Reset messages
    errorMsg.textContent = "";
    successMsg.textContent = "";
    emailInput.style.borderColor = "";

    // Validate
    if (!email) {
      errorMsg.textContent = "Vui lòng nhập email của bạn.";
      emailInput.style.borderColor = "red";
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errorMsg.textContent = "Email không hợp lệ. Vui lòng thử lại.";
      emailInput.style.borderColor = "red";
      return;
    }

    // Lưu vào localStorage
    const subscribers = JSON.parse(localStorage.getItem("subscribers") || "[]");

    // Kiểm tra email đã đăng ký chưa
    if (subscribers.includes(email)) {
      errorMsg.textContent = "Email này đã được đăng ký trước đó.";
      emailInput.style.borderColor = "orange";
      return;
    }

    subscribers.push(email);
    localStorage.setItem("subscribers", JSON.stringify(subscribers));

    // Thành công
    emailInput.value = "";
    emailInput.style.borderColor = "green";
    showToast("Thành công", "Đăng ký thành công!", "success");

    setTimeout(() => {
      successMsg.textContent = "";
      emailInput.style.borderColor = "";
    }, 1000);
  });
}

// đăng nhập

const currentUser = JSON.parse(localStorage.getItem("currentUser"));
const btnHeader = document.getElementById("btn_header");

if (btnHeader) {
  if (currentUser) {
    btnHeader.innerHTML = `👋 ${currentUser.fullName} | Đăng xuất`;
    btnHeader.classList.add("btn-logout");

    btnHeader.onclick = () => {
      showConfirmLogout();
    };
  } else {
    btnHeader.innerText = "Đăng nhập / Đăng ký";

    btnHeader.onclick = () => {
      window.location.href = "./login.html";
    };
  }
}

//xác nhận đăng xuất
const showConfirmLogout = () => {
  const modal = document.createElement("div");
  modal.className = "logout-modal";

  modal.innerHTML = `
    <div class="logout-box">
      <h3>Bạn có muốn đăng xuất không?</h3>
      <div class="logout-actions">
        <button id="confirmLogout">Đăng xuất</button>
        <button id="cancelLogout">Hủy</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  // xác nhận
  document.getElementById("confirmLogout").onclick = () => {
    localStorage.removeItem("currentUser");
    showToast("Thành công", "Đăng xuất thành công!");

    setTimeout(() => {
      location.reload();
    }, 1000);
  };

  // hủy
  document.getElementById("cancelLogout").onclick = () => {
    modal.remove();
  };
};
//total
function showToast(title, message, type = "success") {
  const toast = document.getElementById("toast");

  const div = document.createElement("div");
  div.className = `toast-item ${type === "error" ? "error" : ""}`;

  div.innerHTML = `
    <div>
      <strong>${title}</strong><br/>
      <span>${message}</span>
    </div>
    <div class="close">✖</div>
  `;

  toast.appendChild(div);

  setTimeout(() => div.remove(), 3000);

  div.querySelector(".close").onclick = () => div.remove();
}

// đăt vé
const showConfirmLogin = () => {
  const modal = document.createElement("div");
  modal.className = "logout-modal";

  modal.innerHTML = `
    <div class="logout-box">
      <h3>Bạn cần đăng nhập để đặt vé</h3>
      <div class="logout-actions">
        <button id="confirmLogin">Đăng nhập</button>
        <button id="cancelLogin">Hủy</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  // xác nhận
  document.getElementById("confirmLogin").onclick = () => {
    window.location.href = "./login.html";
  };

  // hủy
  document.getElementById("cancelLogin").onclick = () => {
    modal.remove();
  };
};
// mua vé
const buyTicketHero = () => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!currentUser) {
    showConfirmLogin();
    return;
  }

  // lấy phim hot hiện tại
  const storedMovies = JSON.parse(localStorage.getItem("movies"));
  const hotMovie =
    storedMovies.find((m) => m.isHot) ||
    storedMovies.find((m) => m.status === 1);

  if (hotMovie) {
    localStorage.setItem("selectedMovieId", hotMovie.id);
    window.location.href = "./booking.html";
  }
};
const buyTicket = (id) => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!currentUser) {
    showConfirmLogin();
    return;
  }

  localStorage.setItem("selectedMovieId", id);

  window.location.href = "./booking.html";
};
// xem trailer
const modal = document.getElementById("trailerModal");
const frame = document.getElementById("trailerFrame");
const closeBtn = document.getElementById("closeTrailer");

btnTrailer.addEventListener("click", () => {
  if (!currentHeroMovie || !currentHeroMovie.trailerUrl) {
    showToast("Lỗi", "Phim này chưa có trailer!", "error");
    return;
  }

  const embedUrl = currentHeroMovie.trailerUrl.replace(
    "watch?v=",
    "embed/"
  );

  frame.src = embedUrl;
  modal.style.display = "flex";
});

closeBtn.onclick = () => {
  modal.style.display = "none";
  frame.src = "";
};
// ============================================================
// COUNTDOWN PHIM SẮP CHIẾU
// ============================================================
const comingMovies = [
  {
    title: "Avengers: Doomsday",
    genres: "Hành động, Viễn tưởng",
    releaseDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000), // 12 ngày nữa
    badge: "HOT",
  },
  {
    title: "Moana 3",
    genres: "Hoạt hình, Phiêu lưu",
    releaseDate: new Date(Date.now() + 26 * 24 * 60 * 60 * 1000), // 26 ngày nữa
    badge: "Sắp ra",
  },
  {
    title: "Mission: Impossible 8",
    genres: "Hành động, Gián điệp",
    releaseDate: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000), // 40 ngày nữa
    badge: "Sắp ra",
  },
];

// Hàm tính thời gian còn lại
function tinhCountdown(ngayChieu) {
  const chuaChieu = ngayChieu - new Date(); // milliseconds còn lại

  if (chuaChieu <= 0) return { d: 0, h: 0, m: 0, s: 0 };

  const d = Math.floor(chuaChieu / (1000 * 60 * 60 * 24));
  const h = Math.floor((chuaChieu % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((chuaChieu % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((chuaChieu % (1000 * 60)) / 1000);

  return { d, h, m, s };
}

// Hàm thêm số 0 phía trước nếu < 10 (vd: 5 → "05")
function them0(so) {
  return so < 10 ? "0" + so : "" + so;
}

// Render danh sách phim sắp chiếu
function renderComingMovies() {
  const list = document.getElementById("comingList");
  if (!list) return;

  list.innerHTML = "";

  comingMovies.forEach((phim, index) => {
    const ngayChieu = phim.releaseDate.toLocaleDateString("vi-VN");

    const card = document.createElement("div");
    card.className = "coming-card";

    card.innerHTML = `
      <div class="coming-info">
        <span class="coming-badge">${phim.badge}</span>
        <div class="coming-title">${phim.title}</div>
        <div class="coming-genre">${phim.genres}</div>
        <div class="coming-date">Khởi chiếu: ${ngayChieu}</div>
      </div>
      <div class="coming-timer">
        <div class="coming-unit">
          <div class="coming-num" id="d-${index}">--</div>
          <div class="coming-lbl">Ngày</div>
        </div>
        <span class="coming-sep">:</span>
        <div class="coming-unit">
          <div class="coming-num" id="h-${index}">--</div>
          <div class="coming-lbl">Giờ</div>
        </div>
        <span class="coming-sep">:</span>
        <div class="coming-unit">
          <div class="coming-num" id="m-${index}">--</div>
          <div class="coming-lbl">Phút</div>
        </div>
        <span class="coming-sep">:</span>
        <div class="coming-unit">
          <div class="coming-num" id="s-${index}">--</div>
          <div class="coming-lbl">Giây</div>
        </div>
      </div>
    `;

    list.appendChild(card);
  });

  // Chạy đồng hồ đếm ngược mỗi giây
  setInterval(() => {
    comingMovies.forEach((phim, index) => {
      const tg = tinhCountdown(phim.releaseDate);

      document.getElementById("d-" + index).textContent = them0(tg.d);
      document.getElementById("h-" + index).textContent = them0(tg.h);
      document.getElementById("m-" + index).textContent = them0(tg.m);
      document.getElementById("s-" + index).textContent = them0(tg.s);
    });
  }, 1000);
}