      const images = ['slide1.avif','slide1.webp','slide2.webp']; // add more if needed
      let current = 0;
      const img = document.getElementById('sliderImg');
      const prevArrow = document.getElementById('prevArrow');
      const nextArrow = document.getElementById('nextArrow');
      let slideInterval;

      function nextSlide() {
        img.style.transition = 'opacity 0.6s ease-in-out';
        img.style.opacity = 0;
        setTimeout(() => {
          current = (current + 1) % images.length;
          img.src = images[current];
          img.style.opacity = 1;
        }, 300);
      }

      function prevSlide() {
        img.style.transition = 'opacity 0.6s ease-in-out';
        img.style.opacity = 0;
        setTimeout(() => {
          current = (current - 1 + images.length) % images.length;
          img.src = images[current];
          img.style.opacity = 1;
        }, 300);
      }

      // Start auto-slide every 4 seconds
      function startSlide() {
        slideInterval = setInterval(nextSlide, 4000);
      }

      // Stop auto-slide
      function stopSlide() {
        clearInterval(slideInterval);
      }

      // Arrow click handlers
      nextArrow.addEventListener('click', () => {
        stopSlide();
        nextSlide();
        startSlide();
      });

      prevArrow.addEventListener('click', () => {
        stopSlide();
        prevSlide();
        startSlide();
      });

      // Initial start
      startSlide();

      // Pause on mouse over, resume on mouse out
      img.addEventListener('mouseenter', stopSlide);
      img.addEventListener('mouseleave', startSlide);

      // Touch swipe support for mobile
      let touchStartX = 0;
      let touchEndX = 0;

      img.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
      });

      img.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
      });

      function handleSwipe() {
        if (touchEndX < touchStartX - 30) {
          // Swipe left -> next slide
          stopSlide();
          nextSlide();
          startSlide();
        }
        if (touchEndX > touchStartX + 30) {
          // Swipe right -> prev slide
          stopSlide();
          prevSlide();
          startSlide();
        }
      }


      //password hide and show
      const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";

  passwordInput.type = isPassword ? "text" : "password";
  togglePassword.textContent = isPassword ? "visibility_off" : "visibility";
});



//dynamic of year
 document.getElementById('year').textContent = new Date().getFullYear();


//login btn validation
const usernameInput = document.getElementById("username");
const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", () => {
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (username === "" && password === "") {
    alert("Please enter username and password");
    return;
  }

  if (username === "") {
    alert("Please enter username");
    return;
  }

  if (password === "") {
    alert("Please enter password");
    return;
  }

  // If both fields are filled
  alert(
    "Username: " + username + "\n" +
    "Password: " + password
  );
});
