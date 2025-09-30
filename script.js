
/* Reveal on scroll */
const io = new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');}})},{threshold:.2});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
/* Slider */
const dots=document.querySelectorAll('.dot');const slides=document.querySelectorAll('.slide');
dots.forEach(d=>d.addEventListener('click',()=>{const i=+d.dataset.i;slides.forEach(s=>s.classList.remove('active'));dots.forEach(x=>x.classList.remove('active'));slides[i].classList.add('active');d.classList.add('active');}));
/* Back to top */
const toTop=document.getElementById('toTop'); if(toTop){toTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));}
/* Fake submit */
function fakeSubmit(e){e.preventDefault();const n=document.getElementById('form-note'); if(n){n.textContent='Terima kasih! (Demo) Pesan dikirim secara simulasi.';} return false;}
window.fakeSubmit=fakeSubmit;
