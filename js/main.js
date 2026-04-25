
// Cursor
const cur=document.getElementById('cur'),ring=document.getElementById('cur-r');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX;my=e.clientY;
  cur.style.left=mx+'px';cur.style.top=my+'px';
});
(function loop(){rx+=(mx-rx)*.1;ry+=(my-ry)*.1;
  ring.style.left=(rx-17)+'px';ring.style.top=(ry-17)+'px';
  requestAnimationFrame(loop);})();
document.querySelectorAll('a,button,.proj,.tc,.srv,.stat-pill').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cur.style.transform='translate(-50%,-50%) scale(3)';ring.style.opacity='.3'});
  el.addEventListener('mouseleave',()=>{cur.style.transform='translate(-50%,-50%) scale(1)';ring.style.opacity='1'});
});

// Scroll fade-in
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.1});
document.querySelectorAll('.fi').forEach(el=>io.observe(el));

// Hero auto-in
setTimeout(()=>document.querySelectorAll('#hero .fi').forEach(el=>el.classList.add('in')),100);

// Image upload
function loadImg(input, wrapId, hintId) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const wrap = document.getElementById(wrapId);
    const hint = document.getElementById(hintId);
    hint.style.display = 'none';
    let img = wrap.querySelector('img');
    if (!img) { img = document.createElement('img'); wrap.appendChild(img); }
    img.src = e.target.result;
    img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;position:absolute;inset:0;';
  };
  reader.readAsDataURL(file);
}

// Filter tabs
document.querySelectorAll('.ftab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ftab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.proj').forEach(card => {
      const match = filter === 'all' || card.dataset.cat === filter;
      card.style.display = match ? 'block' : 'none';
    });
  });
});
const secs=['hero','work','about','services','testi','contact'];
window.addEventListener('scroll',()=>{
  let cur2='hero';
  secs.forEach(id=>{const s=document.getElementById(id);if(s&&window.scrollY>=s.offsetTop-200)cur2=id});
  document.querySelectorAll('.nav-links a').forEach(a=>{
    a.classList.toggle('active',a.getAttribute('href')==='#'+cur2);
  });
});

