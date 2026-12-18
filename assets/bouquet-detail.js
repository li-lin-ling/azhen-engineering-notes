(() => {
  const id = new URLSearchParams(window.location.search).get("id");
  const bouquet = bouquetProducts.get(id);
  if (!bouquet) return;

  const detail = document.querySelector("#bouquet-detail");
  const photo = document.createElement("img");
  photo.alt = bouquet.alt;
  photo.width = 675;
  photo.height = 900;
  photo.fetchPriority = "high";
  photo.src = bouquet.image;
  detail.querySelector("#bouquet-photo").append(photo);

  detail.dataset.id = bouquet.id;
  detail.querySelector("#bouquet-name").textContent = bouquet.name;
  detail.querySelector("#bouquet-price").textContent = `¥${bouquet.price}`;
  detail.querySelector("#bouquet-occasion").textContent = `适合${bouquet.occasion}`;
  detail.querySelector("#bouquet-description").textContent = bouquet.description;
  detail.querySelector("#bouquet-palette").textContent = bouquet.palette;
  detail.querySelector("#bouquet-wrapping").textContent = bouquet.wrapping;
  detail.querySelector("[data-add-bouquet]").setAttribute("aria-label", `将${bouquet.name}加入购物袋`);
  document.title = `${bouquet.name} · 花房`;
  document.querySelector("#bouquet-unavailable").hidden = true;
  detail.hidden = false;
})();
