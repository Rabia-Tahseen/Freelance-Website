document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('baySearch');
  const filterButtons = document.querySelectorAll('.filter-chip');
  const cards = document.querySelectorAll('.job-ticket');
  const countLabel = document.getElementById('bayCount');
  const emptyState = document.getElementById('bayEmpty');

  let activeCategory = 'all';

  const params = new URLSearchParams(window.location.search);
  const queryParam = params.get('q');
  if (queryParam && searchInput) {
    searchInput.value = queryParam;
  }

  function applyFilters() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    let visibleCount = 0;

    cards.forEach((card) => {
      const matchesCategory = activeCategory === 'all' || card.dataset.category === activeCategory;
      const matchesSearch = query === '' || card.dataset.search.includes(query);
      const isVisible = matchesCategory && matchesSearch;

      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    if (countLabel) {
      countLabel.textContent = visibleCount === 1
        ? '1 service found'
        : `${visibleCount} services found`;
    }

    if (emptyState) {
      emptyState.hidden = visibleCount !== 0;
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('is-active'));
      button.classList.add('is-active');
      activeCategory = button.dataset.category;
      applyFilters();
    });
  });

  applyFilters();
});
