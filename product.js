const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
const product = products[productId];

if (product) {
  document.title = `${product.title} | ركيز`;

  document.getElementById("breadcrumbProductTitle").textContent = product.title;
  document.getElementById("productTitle").textContent = product.title;
  document.getElementById("productCategory").textContent = product.category;
  document.getElementById("productPrice").textContent = product.price;
  document.getElementById("productOldPrice").textContent = product.oldPrice || "";
  document.getElementById("productDesc").textContent = product.description;
  document.getElementById("productLongDesc").textContent = product.description;
  document.getElementById("stickyProductTitle").textContent = product.title;
  document.getElementById("stickyProductPrice").textContent = product.price;

  const productImage = document.getElementById("productImage");
  const productThumb1 = document.getElementById("productThumb1");
  const productThumb2 = document.getElementById("productThumb2");
  const productThumb3 = document.getElementById("productThumb3");

  productImage.src = product.image;
  productImage.alt = product.title;

  [productThumb1, productThumb2, productThumb3].forEach((thumb) => {
    if (thumb) {
      thumb.src = product.image;
      thumb.alt = product.title;
      thumb.addEventListener("click", () => {
        productImage.src = thumb.src;
      });
    }
  });

  const featuresList = document.getElementById("productFeatures");
  const includesList = document.getElementById("productIncludes");

  featuresList.innerHTML = "";
  includesList.innerHTML = "";

  product.features.forEach((feature) => {
    const li1 = document.createElement("li");
    li1.textContent = feature;
    featuresList.appendChild(li1);

    const li2 = document.createElement("li");
    li2.textContent = feature;
    includesList.appendChild(li2);
  });

  const optionsBox = document.getElementById("productOptionsBox");
  const optionsTitle = document.getElementById("productOptionsTitle");
  const optionsList = document.getElementById("productOptions");

  if (product.options && product.options.length > 0) {
    optionsBox.style.display = "block";
    optionsTitle.textContent = product.optionsTitle || "خيارات المنتج";
    optionsList.innerHTML = "";

    product.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "product-option-btn";
      button.textContent = option;

      if (index === 0) button.classList.add("active");

      button.addEventListener("click", () => {
        document.querySelectorAll(".product-option-btn").forEach((btn) => {
          btn.classList.remove("active");
        });

        button.classList.add("active");
      });

      optionsList.appendChild(button);
    });
  } else {
    optionsBox.style.display = "none";
  }
} else {
  document.getElementById("productTitle").textContent = "المنتج غير موجود";
  document.getElementById("productDesc").textContent = "تأكد من رابط المنتج.";
}

const addToCartBtn = document.getElementById("addToCartBtn");
const buyNowBtn = document.getElementById("buyNowBtn");
const stickyAddToCart = document.getElementById("stickyAddToCart");
const stickyBuyNow = document.getElementById("stickyBuyNow");

function handleAddToCart() {
  if (!productId || !product) return;
  addToCart(productId);
}

function handleBuyNow() {
  if (!productId || !product) return;
  addToCart(productId);
  window.location.href = "cart.html";
}

if (addToCartBtn) addToCartBtn.addEventListener("click", handleAddToCart);
if (stickyAddToCart) stickyAddToCart.addEventListener("click", handleAddToCart);
if (buyNowBtn) buyNowBtn.addEventListener("click", handleBuyNow);
if (stickyBuyNow) stickyBuyNow.addEventListener("click", handleBuyNow);