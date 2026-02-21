const form = document.querySelector('#profileForm');
const saveBtn = document.querySelector('#saveBtn');

const nameInput = document.querySelector('#nameInput');
const emailInput = document.querySelector('#emailInput');
const cityInput = document.querySelector('#cityInput');
const majorInput = document.querySelector('#majorInput');
const gpaInput = document.querySelector('#gpaInput');
const statusInput = document.querySelector('#statusInput');

const previewName = document.querySelector('#previewName');
const previewEmail = document.querySelector('#previewEmail');
const previewCity = document.querySelector('#previewCity');
const previewMajor = document.querySelector('#previewMajor');
const previewGpa = document.querySelector('#previewGpa');
const previewStatus = document.querySelector('#previewStatus');


nameInput.addEventListener('input', () => {
  previewName.textContent = nameInput.value || 'Student Name';
});

emailInput.addEventListener('input', () => {
  previewEmail.textContent = emailInput.value || 'email@example.com';
});

cityInput.addEventListener('input', () => {
  previewCity.textContent = cityInput.value || '—';
});

majorInput.addEventListener('input', () => {
  previewMajor.textContent = majorInput.value || '—';
});

gpaInput.addEventListener('input', () => {
  previewGpa.textContent = gpaInput.value || '—';
});


const boxxx = document.querySelector("#boxxx");
const btnnn = document.querySelector("#btnnn");

btnnn.ещ EventListener('click', () => {
boxxx.classList.add("highlight");
});


statusInput.addEventListener('change', () => {
  if (statusInput.checked) {
    previewStatus.textContent = 'Active';
    previewStatus.className = 'status active';
  } else {
    previewStatus.textContent = 'Inactive';
    previewStatus.className = 'status inactive';
  }
});


saveBtn.addEventListener('click', () => {
  console.log('Save button clicked');
});


form.addEventListener('submit', (e) => {
  e.preventDefault(); 
  alert('Profile saved successfully!');
});

