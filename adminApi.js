let csrfToken = "";

async function request(path, { method = "GET", body, formData = false } = {}) {
  const headers = {};
  const mutating = !["GET", "HEAD"].includes(method);
  if (mutating) {
    if (!csrfToken) await getCsrfToken();
    headers["X-CSRF-Token"] = csrfToken;
  }
  if (body !== undefined && !formData) headers["Content-Type"] = "application/json";

  const response = await fetch(path, {
    method,
    credentials: "same-origin",
    headers,
    body: body === undefined ? undefined : formData ? body : JSON.stringify(body),
  });
  let payload;
  try {
    payload = await response.json();
  } catch (error) {
    throw new Error("The server returned an unreadable response.");
  }
  if (!response.ok) throw new Error(payload.error || `Request failed (${response.status}).`);
  if (payload.csrfToken) csrfToken = payload.csrfToken;
  return payload;
}

export async function getCsrfToken() {
  const payload = await request("/api/auth/csrf");
  csrfToken = payload.csrfToken;
  return csrfToken;
}

export const getCurrentOwner = () => request("/api/auth/me");
export const loginOwner = (credentials) => request("/api/auth/login", { method: "POST", body: credentials });
export const logoutOwner = () => request("/api/auth/logout", { method: "POST", body: {} });
export const getStorefrontCatalog = () => request("/api/storefront/catalog");
export const getStorefrontCarousel = () => request("/api/storefront/carousel");
export const getAdminProducts = () => request("/api/admin/products");
export const getAdminCategories = () => request("/api/admin/categories");
export const getAdminOrders = () => request("/api/admin/orders");
export const getAdminCustomers = () => request("/api/admin/customers");
export const getAdminSummary = () => request("/api/admin/summary");
export const getAdminCarousel = () => request("/api/admin/carousel");

export const saveAdminProducts = (products) =>
  request("/api/admin/products", { method: "PUT", body: { products } });

export const saveAdminCategories = (categories) =>
  request("/api/admin/categories", { method: "PUT", body: { categories } });

export const saveAdminOrders = (orders) =>
  request("/api/admin/orders", { method: "PUT", body: { orders } });

export function saveAdminCarousel(slides) {
  const formData = new FormData();
  const uploadedImages = [];
  const slideData = slides.map((slide) => {
    const { imageBlob, ...metadata } = slide;
    if (slide.sourceType === "upload" && imageBlob instanceof Blob) {
      metadata.uploadIndex = uploadedImages.length;
      uploadedImages.push(imageBlob);
    }
    return metadata;
  });
  formData.append("slides", JSON.stringify(slideData));
  uploadedImages.forEach((image, index) => {
    formData.append("images", image, image.name || `carousel-${index + 1}`);
  });
  return request("/api/admin/carousel", { method: "PUT", body: formData, formData: true });
}

export const bootstrapAdmin = (data) =>
  request("/api/admin/bootstrap", { method: "POST", body: data });
