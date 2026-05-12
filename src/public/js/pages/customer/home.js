// const API = "/api/products";

// /* ================= STATE ================= */
// let state = {
//   keyword: "",
//   category: "",
// };

// let controller = null;
// let debounceTimer = null;

// /* ================= INIT ================= */
// document.addEventListener("DOMContentLoaded", () => {
//   initSearch();
//   initCategory();
//   loadProducts();
// });

// /* ================= SEARCH ================= */
// function initSearch() {
//   const input = document.getElementById("searchInput");
//   const btn = document.getElementById("searchBtn");

//   btn.addEventListener("click", () => {
//     state.keyword = input.value.trim();
//     debounceLoad();
//   });

//   input.addEventListener("keydown", (e) => {
//     if (e.key === "Enter") {
//       state.keyword = input.value.trim();
//       debounceLoad();
//     }
//   });

//   input.addEventListener("input", (e) => {
//     state.keyword = e.target.value.trim();
//     debounceLoad();
//   });
// }

// /* ================= CATEGORY ================= */
// function initCategory() {
//   document.querySelectorAll(".category-btn").forEach((btn) => {
//     btn.addEventListener("click", () => {
//       state.category = btn.dataset.id || "";

//       // ✅ UI active state fix
//       document.querySelectorAll(".category-btn")
//         .forEach(b => b.classList.remove("active"));

//       btn.classList.add("active");

//       debounceLoad();
//     });
//   });
// }

// /* ================= DEBOUNCE ================= */
// function debounceLoad(delay = 300) {
//   clearTimeout(debounceTimer);

//   debounceTimer = setTimeout(() => {
//     loadProducts();
//   }, delay);
// }

// /* ================= LOAD ================= */
// // async function loadProducts() {
// //   try {
// //     let url = API;

// //     if (state.category) {
// //       url = `${API}/category/${state.category}`;
// //     }

// //     const params = new URLSearchParams();

// //     if (state.keyword) {
// //       params.append("search", state.keyword);
// //     }

// //     const qs = params.toString();
// //     if (qs) url += `?${qs}`;

// //     console.log("FINAL URL:", url);

// //     if (controller) controller.abort();
// //     controller = new AbortController();

// //     const res = await fetch(url, {
// //       signal: controller.signal,
// //     });

// //     const data = await res.json();

// //     const products = Array.isArray(data)
// //       ? data
// //       : data.data || [];

// //     renderProducts(products);

// //   } catch (err) {
// //     if (err.name === "AbortError") return;
// //     console.error(err);
// //   }
// // }

// async function loadProducts() {
//   try {
//     const res = await fetch(API);
//     const data = await res.json();

//     allProducts = Array.isArray(data)
//       ? data
//       : data.data || [];

//     renderProducts(allProducts);

//   } catch (err) {
//     console.error(err);
//   }
// }
// /* ================= RENDER ================= */
// function renderProducts(products = []) {
//   const container = document.getElementById("productList");
//   if (!container) return;

//   if (!products.length) {
//     container.innerHTML = `<p class="empty">Không có sản phẩm</p>`;
//     return;
//   }

//   container.innerHTML = products.map(p => {

//     const rawImage = p.image;

//     const imageSrc =
//       typeof rawImage === "string"
//         ? rawImage
//         : rawImage?.url ||
//           rawImage?.path ||
//           "/images/uploads/products/default.jpg";

//     return `
//       <div class="product-card">
//         <img src="${imageSrc}" alt="${p.name || ''}">
//         <h3>${p.name || "No name"}</h3>
//         <p class="price">${formatPrice(p.price || 0)}</p>

//         <div class="product-actions">
//           <button class="btn-detail" data-id="${p.id}">
//             Xem chi tiết
//           </button>
//         </div>
//       </div>
//     `;
//   }).join("");
// }
// /* ================= PRODUCT DETAIL ================= */

// function viewProductDetail(id) {
//   window.location.href = `/product-detail.html?id=${id}`;
// }

// /* ================= FORMAT ================= */
// function formatPrice(price) {
//   return new Intl.NumberFormat("vi-VN").format(price) + "₫";
// }
// /* ================= GLOBAL EVENTS ================= */
// document.addEventListener("click", (e) => {
//   const btn = e.target.closest(".btn-detail");
//   if (!btn) return;

//   const id = btn.dataset.id;
//   if (!id) return;

//   viewProductDetail(id);
// });


const API = "/api/products";

/* ================= STATE ================= */
let state = {
  keyword: "",
  category: "",
};

let allProducts = [];
let debounceTimer = null;

/* ================= INIT ================= */
document.addEventListener("DOMContentLoaded", () => {
  initSearch();
  initCategory();
  loadProducts();
});

/* ================= LOAD DATA (1 LẦN) ================= */
async function loadProducts() {
  try {
    const res = await fetch(API);
    const data = await res.json();

    allProducts = Array.isArray(data)
      ? data
      : data.data || [];

    renderProducts(allProducts);

  } catch (err) {
    console.error("Load products error:", err);
  }
}

/* ================= SEARCH INIT ================= */
function initSearch() {
  const input = document.getElementById("searchInput");
  const btn = document.getElementById("searchBtn");

  const handleSearch = () => {
    state.keyword = input.value.trim();
    debounceSearch();
  };

  btn?.addEventListener("click", handleSearch);

  input?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleSearch();
  });

  input?.addEventListener("input", (e) => {
    state.keyword = e.target.value.trim();
    debounceSearch();
  });
}

/* ================= CATEGORY INIT ================= */
function initCategory() {
  document.querySelectorAll(".category-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.id || "";

      document.querySelectorAll(".category-btn")
        .forEach(b => b.classList.remove("active"));

      btn.classList.add("active");

      debounceSearch();
    });
  });
}

/* ================= DEBOUNCE ================= */
function debounceSearch(delay = 300) {
  clearTimeout(debounceTimer);

  debounceTimer = setTimeout(() => {
    searchProducts();
  }, delay);
}

/* ================= LOCAL SEARCH ================= */
function searchProducts() {
  const keyword = normalizeText(state.keyword);
  const category = state.category;

  let result = [...allProducts];

  // filter category
    if (category) {
    result = result.filter(p =>
        String(p.CategoryID || p.category?.id || p.categoryId) === String(category)
    );
    }

  // filter keyword
  if (keyword) {
    result = result.filter(p =>
      normalizeText(p.name).includes(keyword)
    );
  }

  renderProducts(result);
}

/* ================= NORMALIZE TEXT ================= */
function normalizeText(str) {
  return (str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/* ================= RENDER ================= */
function renderProducts(products = []) {
  const container = document.getElementById("productList");
  if (!container) return;

  if (!products.length) {
    container.innerHTML = `<p class="empty">Không có sản phẩm</p>`;
    return;
  }

  container.innerHTML = products.map(p => {

    const rawImage = p.image;

    const imageSrc =
      typeof rawImage === "string"
        ? rawImage
        : rawImage?.url ||
          rawImage?.path ||
          "/images/uploads/products/default.jpg";

    return `
      <div class="product-card">
        <img src="${imageSrc}" alt="${p.name || ''}">
        <h3>${p.name || "No name"}</h3>
        <p class="price">${formatPrice(p.price || 0)}</p>

        <div class="product-actions">
          <button class="btn-detail" data-id="${p.id}">
            Xem chi tiết
          </button>
        </div>
      </div>
    `;
  }).join("");
}

/* ================= DETAIL ================= */
function viewProductDetail(id) {
  window.location.href = `/product-detail/${id}`;
}

/* ================= FORMAT PRICE ================= */
function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN").format(price) + "₫";
}

/* ================= GLOBAL CLICK ================= */
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-detail");
  if (!btn) return;

  const id = btn.dataset.id;
  if (!id) return;

  viewProductDetail(id);
});