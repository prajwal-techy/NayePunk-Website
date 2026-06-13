const menu = () => {
  document.getElementById('nav').classList.toggle('show');
};

const updateFilter = (filter) => {
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });

  const cards = document.querySelectorAll('.project-card');
  let visibleCount = 0;

  cards.forEach((card) => {
    const category = card.dataset.category;
    const show = filter === 'all' || category === filter;
    card.style.display = show ? 'grid' : 'none';
    if (show) visibleCount += 1;
  });

  const noResults = document.getElementById('no-results');
  if (noResults) {
    noResults.style.display = visibleCount ? 'none' : 'block';
  }
};

const handleFormSubmit = (event) => {
  const form = event.target;
  const message = document.getElementById('form-message');

  event.preventDefault();

  if (!form.checkValidity()) {
    message.textContent = 'Please complete all fields.';
    message.style.color = '#c92726';
    return;
  }

  message.textContent = 'Thank you! Your message has been sent.';
  message.style.color = '#0a502b';
  form.reset();
};

window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.filter-btn').forEach((button) => {
    button.addEventListener('click', () => updateFilter(button.dataset.filter));
  });

  const volunteerForm = document.querySelector('.volunteer-form');
  if (volunteerForm) {
    volunteerForm.addEventListener('submit', handleFormSubmit);
  }
});
