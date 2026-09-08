document.getElementById('year').textContent = new Date().getFullYear();

const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav-links');
menuBtn?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

document.getElementById('rfqForm')?.addEventListener('submit', function(e){
  e.preventDefault();
  const d = new FormData(this);
  const subject = `RFQ Inquiry - ${d.get('project') || 'New Project'} - ${d.get('company') || ''}`;
  const body = [
    'Hello GLHT Industrial Solutions,','',
    `Name: ${d.get('name') || ''}`,
    `Company: ${d.get('company') || ''}`,
    `Email: ${d.get('email') || ''}`,
    `Project / Component: ${d.get('project') || ''}`,'',
    'Project details:', d.get('details') || '','',
    'I will attach available drawings / BOM files to this email.'
  ].join('\n');
  window.location.href = `mailto:yajun@aglobonavi.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});