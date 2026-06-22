function showTab(id, btn) {
  document.querySelectorAll('.menu-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  btn.classList.add('active');
}

function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.submit-btn');
  btn.textContent = 'Message sent ✓';
  btn.classList.add('sent');
  setTimeout(() => {
    btn.textContent = 'Send message';
    btn.classList.remove('sent');
    e.target.reset();
  }, 3000);
}

// Smooth active nav link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const y = window.scrollY + 120;
  sections.forEach(sec => {
    const links = document.querySelectorAll(`.nav-links a[href="#${sec.id}"]`);
    if (y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight) {
      links.forEach(l => l.classList.add('active'));
    } else {
      links.forEach(l => l.classList.remove('active'));
    }
  });
});
