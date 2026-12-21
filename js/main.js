async function loadPageData() {
  try {
    const response = await fetch("json/data.json");
    if (!response.ok) {
      throw new Error("JSON 데이터를 불러오지 못했습니다.");
    }
    const data = await response.json();

    renderBanner(data.banner);
    renderProducts("md-list", data.mdRecommend);
    renderProducts("winter-list", data.winterMenu);
    renderRanking("ranking-list", data.ranking);
    renderCustomerCenter(data.customerCenter);
  } catch (error) {
    console.error(error);
  }
}

// 메인 배너 렌더링
function renderBanner(banner) {
  const bannerEl = document.getElementById("main-banner");
  const titleHtml = banner.title.replace(/\n/g, "<br>");

  bannerEl.innerHTML = `
    <img src="${banner.img}" alt="${banner.badge}">
    <div class="banner-overlay">
      <div class="container">
        <div class="banner-text">
          <span class="badge">${banner.badge}</span>
          <h2>${titleHtml}</h2>
          <p>${banner.desc}</p>
        </div>
      </div>
    </div>
  `;
}

// 상품 카드 렌더링 (MD 추천, 겨울 제철 반찬)
function renderProducts(targetId, items) {
  const container = document.getElementById(targetId);
  container.innerHTML = items
    .map(
      (item) => `
      <article class="product-card">
        <div class="thumb-wrap">
          <img src="${item.img}" alt="${item.title}">
        </div>
        <div class="product-info">
          <h3 class="product-title">${item.title}</h3>
          <p class="product-desc">${item.desc}</p>
          <p class="product-price">${item.price.toLocaleString()}원</p>
        </div>
      </article>
    `
    )
    .join("");
}

// 반찬 순위 렌더링
function renderRanking(targetId, items) {
  const container = document.getElementById(targetId);
  container.innerHTML = items
    .map(
      (item) => `
      <article class="product-card">
        <div class="thumb-wrap">
          <span class="rank-badge">${item.rank}</span>
          <img src="${item.img}" alt="${item.title}">
        </div>
        <div class="product-info">
          <h3 class="product-title">${item.title}</h3>
          <p class="product-desc">${item.desc}</p>
          <p class="product-price">${item.price.toLocaleString()}원</p>
        </div>
      </article>
    `
    )
    .join("");
}

// 고객센터 렌더링
function renderCustomerCenter(cs) {
  const container = document.getElementById("cs-content");
  container.innerHTML = `
    <div class="cs-box">
      <h3>${cs.title}</h3>
      <div class="cs-phone">${cs.phone}</div>
      <p>${cs.hours}</p>
      <p>${cs.holiday}</p>
      <p>이메일: ${cs.email}</p>
    </div>
    <div class="company-info">
      <p><strong>${cs.company}</strong></p>
      <p>주소: ${cs.address}</p>
      <p>${cs.copyright}</p>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", loadPageData);