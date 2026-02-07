  document.addEventListener("DOMContentLoaded", () => {

   /* ----------------Объявление констант----------------------*/ 

   const pricePerItem = 125.00;
   const addToCartBtn = document.querySelector(".add-to-cart"); 
   const minus = document.querySelector(".minus"); 
   const plus = document.querySelector(".plus");
   const qtyValueEl = document.querySelector(".qty-value");
   const binVolumeEl = document.querySelector('.bin-volume');
   const itemInfoText = document.querySelector('.item-info-text');
   const cartItem = document.querySelector(".cart-item");
   const checkoutBtn = document.querySelector(".checkout");
   const cartEmptyText = document.querySelector(".cart-empty");
   const cartLine = document.getElementById("cart-line");
   const cartTotal = document.getElementById("cart-total");
   const cartIconWrapper = document.querySelector(".cart-icon-wrapper");
   const cartWindow = document.querySelector(".cart-show");
   const emptyWrapper = document.querySelector(".empty-wrapper");
   const menuBtn = document.querySelector('.menu');
   const mobileMenu = document.querySelector('.mobile-menu');
   const closeBtn = document.querySelector('.close-menu');
   const lightbox = document.getElementById("lightbox");
   const lightboxImg = document.getElementById("lightbox-img");
   const prevBtn = document.querySelector(".lightbox-prev");
   const nextBtn = document.querySelector(".lightbox-next");
   const bigImages = document.querySelectorAll(".big-image");
   const thumbnails = document.querySelectorAll(".lightbox-thumbs img");
      const previewImages  = [
      "assets/images/image-product-1.jpg",
      "assets/images/image-product-2.jpg",
      "assets/images/image-product-3.jpg",
      "assets/images/image-product-4.jpg",
    ];
    
   /* ----------------Объявление переменных----------------------*/ 
     let qtyValue = Number(document.querySelector('.qty-value').textContent);
      let currentIndex = 0;

  /* ================== FUNCTIONS ================== */
    function resetBinVolume() {
       binVolumeEl.textContent = "";
       binVolumeEl.classList.add("hidden");
       binVolumeEl.setAttribute("aria-hidden", "true");
  } 

    function updateQtyUI() {
    qtyValueEl.textContent = qtyValue;
    qtyValueEl.setAttribute("aria-live", "polite");
  }

    function updateCartSummary(quantity) {

   const qty = Number(quantity) || 0;
  const price = Number(pricePerItem);

  if (qty > 0) {
    const total = price * qty;
    cartLine.textContent = `$${price.toFixed(2)} x ${qty}=`;
    cartTotal.textContent = `$${total.toFixed(2)}`;
   
  } else {
    cartLine.textContent = "";
     cartTotal.textContent = "";
   }
    }

    function updateCartState(quantity) {
      const qty = Number(quantity) || 0;
    if (qty > 0) {
      cartItem.classList.remove("hidden");
      checkoutBtn.classList.remove("hidden");
      cartEmptyText.classList.add("hidden");
      cartWindow.setAttribute("aria-hidden", "false");
    } else {
      cartItem.classList.add("hidden");
      console.log(cartItem);
      
      checkoutBtn.classList.add("hidden");
      cartEmptyText.classList.remove("hidden");
       cartWindow.setAttribute("aria-hidden", "false");
    }
  }

    function initSwiper() {
    const thumbsSwiper = new Swiper(".thumbs-swiper", {
      slidesPerView: 4,
      spaceBetween: 32,
      watchSlidesProgress: true,
    });

    new Swiper(".big-swiper", {
      loop: true,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      thumbs: { swiper: thumbsSwiper },
    });
  }

   function updateLightbox() {
   

    lightboxImg.src = previewImages[currentIndex];

    // Подсветка активной миниатюры
    thumbnails.forEach((thumb, index) => {
      thumb.classList.toggle("active-thumb", index === currentIndex);
    });
  }

    function initEvents() {
    /* Quantity */
    minus.addEventListener("click", () => {
      if (qtyValue > 0) qtyValue--;
      updateQtyUI();
    });

    plus.addEventListener("click", () => {
      qtyValue++;
      updateQtyUI();
    });
    }


    /* ================== INIT ================== */

    /* ===== INIT (СБРОС ПРИ ПЕРЕЗАГРУЗКЕ) ===== */

  localStorage.removeItem("cartQuantity");
  updateCartSummary(0);
  // updateCartState(0);
 resetBinVolume();
  
  initSwiper();
  initEvents();
   cartWindow.classList.add("hidden");
   cartWindow.setAttribute("role", "dialog");
   cartWindow.setAttribute("aria-hidden", "true");

 /* -------------Add to cart --------------*/
    addToCartBtn.addEventListener("click", () => {
    if (qtyValue > 0) { 
        
          localStorage.setItem("cartQuantity", qtyValue);
          updateCartSummary(qtyValue);
          updateCartState(qtyValue); 

          binVolumeEl.textContent = qtyValue;
          binVolumeEl.classList.remove('hidden');
           binVolumeEl.setAttribute("aria-hidden", "false");
    }else {
        updateCartSummary(0);
        updateCartState(0);
        resetBinVolume();
          }
   qtyValue = 0;
      updateQtyUI();
    }); 

    

   /* -----------Mobile menu ---------------*/
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('hidden');
       document.body.style.overflow = 'hidden'; 
    });

  closeBtn.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    document.body.style.overflow = ''; 
  });

  /* -----------------Lightbox ----------------------*/

  bigImages.forEach((img, i) =>
      img.addEventListener("click", () => {
        currentIndex = i;
        updateLightbox();
        lightbox.classList.remove("hidden");
      })
    );

  prevBtn.addEventListener("click", () => {
     currentIndex = (currentIndex - 1 + previewImages.length) % previewImages.length;
      updateLightbox();
      });

nextBtn.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % previewImages.length;
      updateLightbox();
      });

 
     // === CART OPEN / CLOSE ===

// клик по иконке корзины

cartIconWrapper.addEventListener("click", (e) => {
  e.stopPropagation();  

  const qty = Number(localStorage.getItem("cartQuantity")) || 0;

    if (qty > 0) {
    // есть товары
    cartItem.classList.remove("hidden");
    checkoutBtn.classList.remove("hidden");
    cartEmptyText.classList.add("hidden");
  } else {
    // корзина пустая
    cartItem.classList.add("hidden");
    checkoutBtn.classList.add("hidden");
    cartEmptyText.classList.remove("hidden");
  }
cartWindow.setAttribute(
      "aria-hidden",
  cartWindow.classList.toggle("hidden");
});

// клики внутри корзины
cartWindow.addEventListener("click", (e) => {
  e.stopPropagation(); 
});

// клик ВНЕ корзины
document.addEventListener("click", () => {
  cartWindow.classList.add("hidden");
  cartWindow.setAttribute("aria-hidden", "true");
});
const links = document.querySelectorAll(".nav-link");

links.forEach(link => {
  link.addEventListener("click", () => {
    links.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
  });
});

});