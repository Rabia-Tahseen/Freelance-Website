function forgeStars(rating) {
  const full = Math.min(5, Math.max(0, Math.floor(rating + 0.25)));
  return '★'.repeat(full) + '☆'.repeat(5 - full);
}

function forgeShowToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toast.forgeTimer);
  toast.forgeTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const service = forgeGetService(id) || FORGE_SERVICES[0];
  const content = document.getElementById('detailsContent');
  const empty = document.getElementById('detailsEmpty');

  if (!service) {
    if (content) content.hidden = true;
    if (empty) empty.hidden = false;
    return;
  }

  const freelancer = forgeGetFreelancer(service.freelancerId);
  const gallery = freelancer ? freelancer.portfolio : [];
  

  document.title = `${service.title} — Forge`;

  document.getElementById('breadcrumbTitle').textContent = service.title;
  document.getElementById('bannerCategory').textContent = service.category;
  document.getElementById('bannerTitle').textContent = service.title;
  document.getElementById('serviceDescription').textContent = service.description;

  const c1 = freelancer ? freelancer.c1 : '#1d496d';
  const c2 = freelancer ? freelancer.c2 : '#0e3454';

  const banner = document.getElementById('serviceBanner');
  banner.style.setProperty('--c1', c1);
  banner.style.setProperty('--c2', c2);

  const bannerAvatar = document.getElementById('bannerAvatar');
  bannerAvatar.style.setProperty('--c1', c1);
  bannerAvatar.style.setProperty('--c2', c2);

  const freelancerLink = document.getElementById('bannerFreelancerLink');
  const bannerRating = document.getElementById('bannerRating');
  if (freelancer) {
    freelancerLink.textContent = freelancer.name;
    freelancerLink.href = `profile.html?id=${freelancer.id}`;
    bannerRating.innerHTML =
      `${forgeStars(freelancer.rating)} <span>${freelancer.rating.toFixed(1)} (${freelancer.reviewsCount})</span>`;
  }

  const featureList = document.getElementById('featureList');
  service.features.forEach((feature) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8.5L6.2 11.7L13 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <span>${feature}</span>
    `;
    featureList.appendChild(li);
  });

  const galleryGrid = document.getElementById("galleryGrid");
const galleryPreview = document.getElementById("galleryPreview");

gallery.forEach((item, index) => {
  const card = document.createElement("div");
  card.className = "gallery-card";

  card.innerHTML = `
    <img
      class="gallery-card__image"
      src="${item.image}"
      alt="${item.label}"
      loading="lazy"
      decoding="async"
    >
    <div class="gallery-card__label">
      ${item.label}
    </div>
  `;

  card.addEventListener("click", () => {
    galleryPreview.innerHTML = `
      <img
        class="gallery-preview__image"
        src="${item.image}"
        alt="${item.label}"
        decoding="async"
      >
    `;
  });

  galleryGrid.appendChild(card);

  // Show first image by default
  if (index === 0) {
    galleryPreview.innerHTML = `
      <img
        class="gallery-preview__image"
        src="${item.image}"
        alt="${item.label}"
        decoding="async"
      >
    `;
  }
});
  document.getElementById('priceAmount').textContent = `$${service.price}`;
  document.getElementById('priceUnit').textContent = `/ ${service.priceUnit}`;
  document.getElementById('deliveryRow').textContent = `${service.deliveryDays}-day delivery`;
  document.getElementById('revisionsRow').textContent = `${service.revisions} revisions included`;

  document.getElementById('orderBtn').addEventListener('click', () => {
    forgeShowToast("This is a demo — checkout isn't connected yet.");
  });

  const contactSellerBtn = document.getElementById('contactSellerBtn');
  const viewProfileLink = document.getElementById('viewProfileLink');
  if (freelancer) {
    contactSellerBtn.href = `mailto:${freelancer.email}?subject=${encodeURIComponent('Question about: ' + service.title)}`;
    viewProfileLink.href = `profile.html?id=${freelancer.id}`;
  } else {
    contactSellerBtn.hidden = true;
    viewProfileLink.hidden = true;
  }

  const reviews = service.reviews || [];
  const reviewAverage = reviews.length
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0;

  document.getElementById('reviewAverage').textContent = reviewAverage.toFixed(1);
  document.getElementById('reviewStars').textContent = forgeStars(reviewAverage);
  document.getElementById('reviewCount').textContent = `${reviews.length} review${reviews.length === 1 ? '' : 's'}`;

  const reviewsList = document.getElementById('reviewsList');
  reviews.forEach((review) => {
    const card = document.createElement('article');
    card.className = 'review-card';
    card.innerHTML = `
      <div class="review-card__head">
        <span class="review-avatar" style="--c1:${review.c1};--c2:${review.c2};"></span>
        <div>
          <div class="review-card__name">${review.name}</div>
          <div class="review-card__date">${review.date}</div>
        </div>
      </div>
      <div class="review-card__stars">${forgeStars(review.rating)}</div>
      <p class="review-card__text">${review.text}</p>
    `;
    reviewsList.appendChild(card);
  });
});
