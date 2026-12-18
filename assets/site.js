const catalog = document.querySelector(".product-grid");
const cards = [...catalog.querySelectorAll(".product")];
const filters = document.querySelector(".filters");
const filterStatus = document.querySelector("#filter-status");
const bag = document.querySelector("#bag");
const bagTrigger = document.querySelector("[data-bag-open]");
const countBadge = document.querySelector(".bag-count");
const bagItems = document.querySelector("#bag-items");
const emptyBag = document.querySelector("#empty-bag");
const orderForm = document.querySelector("#order-form");
const note = document.querySelector("#gift-note");
const pickupDate = document.querySelector("#pickup-date");
const subtotal = document.querySelector("#bag-total");
const preview = document.querySelector("#order-preview");
const status = document.querySelector("#shop-status");
const storageKey = "azhen-flower-bag-v1";
const maxQuantity = 20;

const products = new Map(cards.map((card) => [
  card.dataset.id,
  {
    name: card.querySelector("h3").textContent,
    price: Number(card.dataset.price),
    image: card.querySelector("img").getAttribute("src"),
  },
]));

const quantities = new Map();
let statusTimer;

const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");
pickupDate.min = `${year}-${month}-${day}`;

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) ?? "{}");
  for (const id of products.keys()) {
    const quantity = saved?.[id];
    if (Number.isInteger(quantity) && quantity >= 1 && quantity <= maxQuantity) {
      quantities.set(id, quantity);
    }
  }
} catch {
  // The session still works if the browser restricts storage on local files.
}

function announce(message) {
  status.textContent = message;
  window.clearTimeout(statusTimer);
  statusTimer = window.setTimeout(() => { status.textContent = ""; }, 2600);
}

function formatPrice(value) {
  return `¥${value}`;
}

function quantityButton(action, text, label) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.action = action;
  button.textContent = text;
  button.setAttribute("aria-label", label);
  return button;
}

function buildBagItem(id, quantity) {
  const product = products.get(id);
  const item = document.createElement("li");
  item.className = "bag-item";
  item.dataset.id = id;

  const image = document.createElement("img");
  image.src = product.image;
  image.alt = "";

  const details = document.createElement("div");
  const name = document.createElement("p");
  name.className = "bag-item-name";
  name.textContent = product.name;
  const amount = document.createElement("p");
  amount.className = "bag-item-amount";
  amount.textContent = formatPrice(product.price * quantity);
  details.append(name, amount);

  const controls = document.createElement("div");
  controls.className = "quantity";
  const count = document.createElement("span");
  count.textContent = quantity;
  count.setAttribute("aria-label", `${quantity} 束`);
  controls.append(
    quantityButton("minus", "−", `减少${product.name}数量`),
    count,
    quantityButton("plus", "+", `增加${product.name}数量`),
    quantityButton("remove", "移除", `移除${product.name}`),
  );
  item.append(image, details, controls);
  return item;
}

function renderBag() {
  let itemCount = 0;
  let total = 0;
  const rows = [];
  for (const [id, quantity] of quantities) {
    itemCount += quantity;
    total += products.get(id).price * quantity;
    rows.push(buildBagItem(id, quantity));
  }
  countBadge.textContent = itemCount;
  countBadge.setAttribute("aria-label", `${itemCount} 束`);
  bagItems.replaceChildren(...rows);
  emptyBag.hidden = itemCount > 0;
  orderForm.hidden = itemCount === 0;
  subtotal.value = formatPrice(total);
  preview.hidden = true;
}

function setQuantity(id, quantity) {
  if (quantity > maxQuantity) {
    announce(`同一款花束最多加入 ${maxQuantity} 束。`);
    return;
  }

  if (quantity <= 0) quantities.delete(id);
  else quantities.set(id, quantity);

  try {
    localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(quantities)));
  } catch {
    // An unavailable storage API does not prevent use of the current bag.
  }
  renderBag();
}

filters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (!button || button.getAttribute("aria-pressed") === "true") return;

  const category = button.dataset.filter;
  for (const option of filters.querySelectorAll("button")) {
    option.setAttribute("aria-pressed", String(option === button));
  }
  let shown = 0;
  for (const card of cards) {
    const matches = category === "all" || card.dataset.category === category;
    card.hidden = !matches;
    if (matches) shown += 1;
  }
  filterStatus.textContent = `显示 ${shown} 款花束`;
  filters.dispatchEvent(new Event("catalog:filtered"));
});

catalog.addEventListener("click", (event) => {
  const button = event.target.closest(".add");
  if (!button) return;

  const id = button.closest(".product").dataset.id;
  const current = quantities.get(id) ?? 0;
  setQuantity(id, current + 1);
  if (current < maxQuantity) announce(`已将${products.get(id).name}加入购物袋`);
});

bagTrigger.addEventListener("click", () => bag.showModal());

bagItems.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const row = button.closest(".bag-item");
  const { id } = row.dataset;
  const action = button.dataset.action;
  const quantity = quantities.get(id);
  const next = action === "remove" ? 0 : quantity + (action === "plus" ? 1 : -1);
  setQuantity(id, next);
  const nextButton = bagItems.querySelector(`[data-id="${id}"] [data-action="${action}"]`);
  (nextButton ?? bagItems.querySelector("button") ?? bag.querySelector(".close")).focus();
});

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const items = [...quantities].map(([id, quantity]) => `${products.get(id).name} × ${quantity}`);
  const title = document.createElement("h3");
  title.textContent = "订单预览";
  const breakdown = document.createElement("p");
  breakdown.textContent = `${items.join("、")}，合计 ${subtotal.value}。`;
  const remark = document.createElement("p");
  remark.textContent = note.value.trim() ? `卡片留言　${note.value.trim()}` : "未填写卡片留言";
  const pickup = document.createElement("p");
  pickup.textContent = pickupDate.value ? `取花日期　${pickupDate.value}` : "未选择取花日期";
  const explanation = document.createElement("p");
  explanation.textContent = "这是演示订单，内容仅在当前页面展示。";
  preview.replaceChildren(title, breakdown, remark, pickup, explanation);
  preview.hidden = false;
  preview.scrollIntoView({ block: "nearest" });
});

orderForm.addEventListener("input", () => { preview.hidden = true; });
for (const control of catalog.querySelectorAll(".add")) control.hidden = false;
filters.hidden = false;
bagTrigger.hidden = false;
renderBag();
