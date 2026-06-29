function forgeStars(rating) {
  const full = Math.min(5, Math.max(0, Math.floor(rating + 0.25)));
  return '★'.repeat(full) + '☆'.repeat(5 - full);
}

function forgePickImage(obj) {
  if (!obj) return null;
  return obj.image || obj.img || obj.photo || obj.src || null;
}

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const freelancer = forgeGetFreelancer(id) || FORGE_FREELANCERS[0];
  const content = document.getElementById('profileContent');
  const empty = document.getElementById('profileEmpty');

  if (!freelancer) {
    if (content) content.hidden = true;
    if (empty) empty.hidden = false;
    return;
  }

  document.title = `${freelancer.name} — ${freelancer.title} — Forge`;

  const initials = freelancer.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const avatar = document.getElementById('profileAvatar');
  avatar.style.setProperty('--c1', freelancer.c1);
  avatar.style.setProperty('--c2', freelancer.c2);
  avatar.textContent = initials;

  document.getElementById('breadcrumbName').textContent = freelancer.name;
  document.getElementById('profileName').textContent = freelancer.name;
  document.getElementById('profileRole').textContent = freelancer.title;
  document.getElementById('profileLocation').textContent = freelancer.location;
  document.getElementById('profileBio').textContent = freelancer.bio;
  document.getElementById('profileRating').innerHTML =
    `${forgeStars(freelancer.rating)} <span>${freelancer.rating.toFixed(1)} (${freelancer.reviewsCount} reviews)</span>`;

  document.getElementById('statOrders').textContent = freelancer.completedOrders;
  document.getElementById('statResponse').textContent = freelancer.responseTime;
  document.getElementById('statMember').textContent = freelancer.memberSince;

  const contactBtn = document.getElementById('contactBtn');
  contactBtn.href = `mailto:${freelancer.email}?subject=${encodeURIComponent('Project inquiry via Forge')}`;

  const copyBtn = document.getElementById('copyEmailBtn');
  const copyFeedback = document.getElementById('copyFeedback');
  copyBtn.addEventListener('click', () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(freelancer.email)
        .then(() => {
          copyFeedback.textContent = 'Email copied';
        })
        .catch(() => {
          copyFeedback.textContent = freelancer.email;
        });
    } else {
      copyFeedback.textContent = freelancer.email;
    }
    copyFeedback.classList.add('is-visible');
    window.setTimeout(() => copyFeedback.classList.remove('is-visible'), 2200);
  });

  const skillsList = document.getElementById('skillsList');
  freelancer.skills.forEach((skill) => {
    const span = document.createElement('span');
    span.className = 'skill-pill';
    span.textContent = skill;
    skillsList.appendChild(span);
  });

  const timelineList = document.getElementById('timelineList');
  freelancer.experience.forEach((job) => {
    const item = document.createElement('div');
    item.className = 'timeline__item';
    item.innerHTML = `
      <div class="timeline__role">${job.role}</div>
      <div class="timeline__company">${job.company}</div>
      <div class="timeline__period">${job.period}</div>
    `;
    timelineList.appendChild(item);
  });

  const services = forgeGetServicesByFreelancer(freelancer.id);

  const fallbackPhotos = [];
  services.forEach((service) => {
    (service.gallery || []).forEach((galleryItem) => {
      const src = forgePickImage(galleryItem);
      if (src) fallbackPhotos.push(src);
    });
  });

  const portfolioGrid = document.getElementById('portfolioGrid');
  freelancer.portfolio.forEach((item, index) => {
    const photoSrc = forgePickImage(item) || fallbackPhotos[index] || null;
    const card = document.createElement('div');
    card.className = 'portfolio-card';

    if (photoSrc) {
      card.innerHTML = `
        <img class="portfolio-card__image" src="${photoSrc}" alt="${item.label}" loading="lazy" decoding="async" />
        <div class="portfolio-card__label">${item.label}</div>
      `;
    } else {
      card.innerHTML = `
        <div class="portfolio-card__image" style="background:linear-gradient(135deg, ${item.c1}, ${item.c2}); display:flex; align-items:center; justify-content:center; color:#fff; font-weight:600; text-align:center; padding:0.8rem;">${item.label}</div>
      `;
    }

    portfolioGrid.appendChild(card);
  });

  const servicesSection = document.getElementById('profileServicesSection');
  const servicesGrid = document.getElementById('profileServicesGrid');

  if (services.length === 0) {
    servicesSection.hidden = true;
  } else {
    servicesGrid.innerHTML = services
      .map(
        (service) => `
      <a href="service-details.html?id=${service.id}" class="profile-service-card">
        <div class="profile-service-card__content">
          <span class="profile-service-card__category">${service.category}</span>
          <h3 class="profile-service-card__title">${service.title}</h3>
          <div class="profile-service-card__price">From $${service.price}</div>
          <h4 class="profile-service-card__subtitle">What's included</h4>
          <ul class="profile-service-card__features">
            ${service.features
              .slice(0, 6)
              .map((feature) => `<li>${feature}</li>`)
              .join('')}
          </ul>
        </div>
      </a>
    `
      )
      .join('');
  }
});
