// --- CATEGORY SCROLL ---
function scrollLeftCategory(){
  document.getElementById('categoryScroll').scrollLeft -= 300;
}

function scrollRightCategory(){
  document.getElementById('categoryScroll').scrollLeft += 300;
}

// --- HERO AUTO SLIDER ---
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slider-inner img.slide');

function nextSlide() {
  if (slides.length === 0) return; // Mencegah error jika gambar kosong
  
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
}

// Ganti slide setiap 3 detik otomatis
setInterval(nextSlide, 3000);

// --- DETEKSI BUTTON KLIK ---
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
  button.addEventListener('click', () => {
    console.log('Button clicked');
  });
});