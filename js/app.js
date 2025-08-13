// Sample movie data
const movies = [
  {
    id:1,
    title:"Thế Giới Mới",
    year:2025,
    genres:["Hành động","Khoa học viễn tưởng"],
    director:"Damien Chazelle",
    actors:["Anthony Mackie, Harrison Ford và dàn diễn viên tài năng"],
    description:"Một cuộc phiêu lưu xuyên không gian đầy kịch tính và cảm xúc.",
    poster:"https://iguov8nhvyobj.vcdn.cloud/media/catalog/product/cache/1/image/c5f0a1eff4c394a251036189ccddaacd/c/a/captain_america_th_gi_i_m_i_-_official_poster.jpg"
  },
  {
    id:2,
    title:"Yêu Em Từ Cái Nhìn Đầu Tiên",
    year:2015,
    genres:["Tình cảm","Lãng mạn"],
    director:"Lâm Ngọc Phân",
    actors:["Dương Dương","Trịnh Sảng"],
    description:"“ Yêu em từ cái nhìn đầu tiên” bắt đầu từ một câu chuyện tình yêu trên mạng. Sau khi “ly hôn” (trong trò chơi) với Chân Thủy Vô Hương – một cao thủ của game Thiện Nữ U Hồn, Bối Vy Vy – hoa khôi khoa Công nghệ thông tin trường Đại học nổi tiếng A với nickname là Lô Vĩ Vy Vy đã “tái hôn” với Đại thần Nhất Tiếu Nại Hà – đệ nhất cao thủ trong game. Không ngờ khi hai người quyết định gặp mặt nhau ngoài đời, đệ nhất cao thủ Nhất Tiếu Nại Hà lại là Tiêu Nại – đại thần của trường đại học A.",
    poster:"https://vietsubphim.org/wp-content/uploads/2025/04/yeu-em-tu-cai-nhin-dau-tien.webp"
  },
  {
    id:3,
    title:"Đẹp trai là số 1",
    year:2020,
    genres:["Tình cảm","Gia đình"],
    director:"Lục Mang Tinh",
    actors:["Đinh Vũ Hề","Trương Dư Hi"],
    description:"Chuyển thể từ tiểu thuyết cùng tên của tác giả Lục Mang Tinh, Đẹp Trai Là Số Một kể về chuyện tình đầy hài hước của cặp đôi oan gia Tô Căng Bắc (Trương Dư Hi) và Chu Thời Uẩn (Đinh Vũ Hề).",
    poster:"https://scontent.fsgn2-11.fna.fbcdn.net/v/t1.6435-9/94477596_951331838657118_8864975175125303296_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=127cfc&_nc_ohc=-jYWoHsxasgQ7kNvwHePmaf&_nc_oc=Adn4KmgcRKfhguexyyK5Kq0dnaAuhkV_BG3IrBeoyclzXQOJPjI24WL9KpQ2pUF-SQY&_nc_zt=23&_nc_ht=scontent.fsgn2-11.fna&_nc_gid=OLa-MNsQlIno5PfJ59OXig&oh=00_AfVDW9gS57k6CpHvPUC9Z5ixMDKozboeegHaeX8qXC5EtQ&oe=68C3A4CA"
  },
  {
    id:4,
    title:"True Beauty",
    year:2020,
    genres:["Tình cảm","Gia đình"],
    director:"Kim Sang-hyeob",
    actors:[" Moon Ga-young, Cha Eun-woo, Hwang In-yeop và Park Yoo-na."],
    description:"Nữ sinh trung học 18 tuổi Im Joo-Gyeong (Moon Ga-young) là một người luôn mặc cảm về ngoại hình của mình, cô bị gia đình kỳ thị và bạn bè bắt nạt vì bị cho là xấu xí. Từ đây, cô bắt đầu học cách trang điểm bằng cách say sưa xem các video hướng dẫn trang điểm trên internet. Khi Joo-Gyeong thành thạo nghệ thuật trang điểm cũng là lúc cô chuyển đến ngôi trường mới và bắt đầu cuộc sống mới sau những chuỗi ngày bắt nạt ở trường cũ.",
    poster:"https://upload.wikimedia.org/wikipedia/vi/a/ab/Ve_dep_dich_thuc_TV_seriesr.jpg"
  },
  {
    id:5,
    title:"Rosemary's Baby",
    year:1968,
    genres:["Tâm lý","Kinh dị"],
    director:"Roman Polanski",
    actors:["Mia Farrow, John Cassavetes, Ruth Gordon,..."],
    description:"Bí mật về quá khứ khiến cả một thị trấn phải đối diện nỗi sợ.",
    poster:"https://image.voh.com.vn/voh/Image/2022/03/18/top-20-phim-tam-ly-kinh-di-hay-nhat-6.jpg?t=o&w=768&q=85"
  },
  {
    id:6,
    title:"Mickey 17",
    year:2025,
    genres:["Khoa học viễn tưởng","Hành động"],
    director:" Bong Joon-ho ",
    actors:["Robert Pattinson, Steven Yeun và Toni Collette"],
    description:"Câu chuyện về trí tuệ nhân tạo và những hệ quả đạo đức.",
    poster:"https://simg.zalopay.com.vn/zlp-website/assets/phim_khoa_hoc_vien_tuong_2_625797ee63.jpg"
  },
  {
    id:7,
    title:" Tiểu đội X - Visible lie ",
    year:2018,
    genres:["Hành động","Tâm lý"],
    director:"Đỗ Nam",
    actors:[" Trương Siêu, Lý Thần Hạo, Mễ Lỗ,"],
    description:"Câu chuyện tập trung vào 4 thành viên của tổ tâm lý tội phạm, những người sử dụng trí thông minh cao và kỹ năng phân tích tâm lý để điều tra các vụ án phức tạp. Dưới sự chỉ đạo của giáo sư Từ Lãng (Trương Siêu), một chuyên gia tội phạm học lừng danh, Tiểu Đội X đã đối mặt với những vụ án hóc búa và nghiêm trọng. Bộ phim nổi bật với các tình tiết gay cấn, các bí ẩn khó giải và nỗ lực không ngừng của đội điều tra để khám phá sự thật.",
    poster:"https://simg.zalopay.com.vn/zlp-website/assets/phim_tam_ly_toi_pham_hay_7_4082161407.jpg"
  },
  {
    id:8,
    title:"La la Land",
    year:2016,
    genres:["Nhạc kịch","Lãng mạn"],
    director:"Damien Chazelle",
    actors:["Ryan Gosling, Emma Stone, J. K. Simmons, Finn Wittrock, Rosemarie DeWitt, …"],
    description:"Bộ phim kể về Mia – một nữ diễn viên tự do phải làm thêm công việc pha chế để có thể thực hiện ước mơ của mình là trở nên nổi tiếng. Cô vô tình gặp gỡ Sebastian – một nhạc công Jazz cũng có đam mê mở một hộp đêm của riêng mình. Sau cuộc gặp gỡ, họ hợp nhau, thân thiết, chia sẻ với nhau về khát vọng và ước mơ của mình.",
    poster:"https://bloganchoi.com/wp-content/uploads/2022/03/nhac-kich-9-696x1044.jpg"
  },
  {
    id:9,
    title:"Qủy Nhập Tràng",
    year:2025,
    genres:["Kinh dị","Phiêu lưu"],
    director:" Pom Nguyễn",
    actors:[" Vân Dung, Quang Tuấn, Khả Như"],
    description:"Lấy cảm hứng từ truyền thuyết kinh dị nhất về “người chết sống dậy”, Quỷ Nhập Tràng là câu chuyện được lấy bối cảnh tại một ngôi làng chuyên nghề mai táng, gắn liền với những hoạt động đào mộ, tẩm liệm và chôn cất người chết.",
    poster:"https://www.bhdstar.vn/wp-content/uploads/2025/02/referenceSchemeHeadOfficeallowPlaceHoldertrueheight700ldapp-24.jpg"
  },
  {
    id:10,
    title:"THUNDERBOLTS ",
    year:2025,
    genres:["Khoa học viễn tưởng","Tâm lý"],
    director:"Jake Schreier",
    actors:["Sebastian Stan, Florence Pugh, David Harbour và Harrison Ford"],
    description:"Biệt Đội Sấm Sét (Thunderbolts) là một phim khoa học viễn tưởng kết hợp hành động siêu anh hùng do Marvel Studios sản xuất, dự kiến ra mắt vào năm 2025.",
    poster:"https://simg.zalopay.com.vn/zlp-website/assets/phim_khoa_hoc_vien_tuong_1_4c25078d79.jpg"
  },
];


// DOM Elements
const moviesGrid = document.getElementById('moviesGrid');
const genreList = document.getElementById('genreList');
const searchInput = document.getElementById('search');
const modal = document.getElementById('movieModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
const modalBackdrop = document.getElementById('modalBackdrop');
const themeToggle = document.getElementById('themeToggle');

let selectedGenres = new Set();
let searchTerm = "";

// ---------- THEME ----------
function applyThemeFromStorage(){
  const mode = localStorage.getItem('md-mode');
  if(mode === 'dark'){
    document.body.classList.add('dark-mode');
    themeToggle.checked = true;
  } else {
    document.body.classList.remove('dark-mode');
    themeToggle.checked = false;
  }
}
themeToggle.addEventListener('change', ()=>{
  if(themeToggle.checked){
    document.body.classList.add('dark-mode');
    localStorage.setItem('md-mode','dark');
  } else {
    document.body.classList.remove('dark-mode');
    localStorage.setItem('md-mode','light');
  }
});
applyThemeFromStorage();

// ---------- RENDER MOVIES ----------
function createMovieCard(movie){
  const card = document.createElement('div');
  card.className = 'movie-card';
  card.setAttribute('data-id', movie.id);

  const img = document.createElement('img');
  img.className = 'poster';
  img.src = movie.poster;
  img.alt = movie.title + ' poster';

  const body = document.createElement('div');
  body.className = 'card-body';
  const title = document.createElement('div');
  title.className = 'title';
  title.textContent = movie.title;

  const meta = document.createElement('div');
  meta.className = 'meta';
  meta.textContent = `${movie.year} • ${movie.genres.join(', ')}`;

  body.appendChild(title);
  body.appendChild(meta);

  card.appendChild(img);
  card.appendChild(body);

  // click -> open modal
  card.addEventListener('click', ()=> openModal(movie.id));

  return card;
}

function renderMovies(list){
  moviesGrid.innerHTML = '';
  if(list.length === 0){
    moviesGrid.innerHTML = '<p class="no-results">Không tìm thấy phim phù hợp.</p>';
    return;
  }
  const fragment = document.createDocumentFragment();
  list.forEach(m => fragment.appendChild(createMovieCard(m)));
  moviesGrid.appendChild(fragment);
}

// ---------- GENRES ----------
function getAllGenres(){
  const genreSet = new Set();
  movies.forEach(m => m.genres.forEach(g => genreSet.add(g)));
  return Array.from(genreSet).sort();
}

function renderGenreFilters(){
  const genres = getAllGenres();
  genreList.innerHTML = '';
  genres.forEach(g => {
    const id = 'genre-' + g.replaceAll(/\s+/g, '-').toLowerCase();
    const wrapper = document.createElement('label');
    wrapper.className = 'genre-item';
    wrapper.innerHTML = `<input type="checkbox" value="${g}" id="${id}" /> <span>${g}</span>`;
    genreList.appendChild(wrapper);

    const checkbox = wrapper.querySelector('input');
    checkbox.addEventListener('change', (e)=>{
      if(e.target.checked) selectedGenres.add(e.target.value);
      else selectedGenres.delete(e.target.value);
      applyFilters();
    });
  });
}

// ---------- FILTERS ----------
function applyFilters(){
  const term = searchTerm.trim().toLowerCase();

  const filtered = movies.filter(m => {
    // genre filter
    if(selectedGenres.size > 0){
      const intersects = m.genres.some(g => selectedGenres.has(g));
      if(!intersects) return false;
    }
    // search filter
    if(term){
      return m.title.toLowerCase().includes(term);
    }
    return true;
  });

  renderMovies(filtered);
}

// ---------- SEARCH (debounce) ----------
function debounce(fn, wait){
  let t;
  return function(...args){
    clearTimeout(t);
    t = setTimeout(()=> fn.apply(this,args), wait);
  }
}

const onSearch = debounce((val)=>{
  searchTerm = val;
  applyFilters();
}, 350);

searchInput.addEventListener('input', (e)=>{
  onSearch(e.target.value);
});

// ---------- MODAL ----------
function openModal(id){
  const movie = movies.find(m => m.id === id);
  if(!movie) return;
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden','false');

  modalBody.innerHTML = `
    <img class="modal-poster" src="${movie.poster}" alt="${movie.title} poster"/>
    <div class="modal-info">
      <h2>${movie.title} <span class="meta">(${movie.year})</span></h2>
      <div class="tag">${movie.genres.join(' • ')}</div>
      <p><strong>Đạo diễn:</strong> ${movie.director}</p>
      <p><strong>Diễn viên:</strong> ${movie.actors.join(', ')}</p>
      <p style="margin-top:.6rem">${movie.description}</p>
    </div>
  `;
}

function closeModal(){
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden','true');
}
modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);

// initialize
renderGenreFilters();
applyFilters();
