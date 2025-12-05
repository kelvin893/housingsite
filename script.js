

// ✅ Run the script only after the DOM is fully loaded
document.addEventListener("DOMContentLoaded", function () {

  // 🔍 Select all elements with the class "badge"
  document.querySelectorAll('.badge').forEach(badge => {
    
    // 📌 Get the text inside the badge, remove extra spaces, and make it lowercase
    const status = badge.textContent.trim().toLowerCase();

    // ✅ Check if the badge text is "available"
    if (status === "available") {
      // 🎨 Add the CSS class "available" to style it (e.g., green color)
      badge.classList.add("available");

    // ❌ Check if the badge text is "not available"
    } else if (status === "not available") {
      // 🎨 Add the CSS class "unavailable" to style it (e.g., red color)
      badge.classList.add("unavailable");
    }
  });
});




// -------------------------------------------------------------------------Lazy load the image
    document.addEventListener("DOMContentLoaded", () => {
      const lazyImages = [].slice.call(document.querySelectorAll("img[data-src]"));

      if ("IntersectionObserver" in window) {
        // ✅ Modern browsers use IntersectionObserver
        const observer = new IntersectionObserver((entries, obs) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              loadImage(entry.target);
              obs.unobserve(entry.target);
            }
          });
        }, { rootMargin: "100px 0px", threshold: 0.1 });

        lazyImages.forEach(img => observer.observe(img));
      } else {
        // ❌ Older browsers fallback
        let lazyLoadThrottleTimeout;

        function lazyLoad() {
          if (lazyLoadThrottleTimeout) {
            clearTimeout(lazyLoadThrottleTimeout);
          }

          lazyLoadThrottleTimeout = setTimeout(() => {
            const scrollTop = window.pageYOffset;
            lazyImages.forEach(img => {
              if (img.offsetTop < (window.innerHeight + scrollTop + 200)) {
                loadImage(img);
              }
            });

            // Remove images that have been loaded
            lazyImages = lazyImages.filter(img => img.dataset.src);
          }, 20);
        }

        function loadImage(img) {
          img.src = img.dataset.src;
          img.onload = () => img.classList.add("loaded");
          img.removeAttribute("data-src");
        }

        // Run on events
        window.addEventListener("scroll", lazyLoad);
        window.addEventListener("resize", lazyLoad);
        window.addEventListener("orientationChange", lazyLoad);

        // Initial check
        lazyLoad();
      }

      // Reusable loader
      function loadImage(img) {
        img.src = img.dataset.src;
        img.onload = () => img.classList.add("loaded");
        img.removeAttribute("data-src");
      }
    });


// ------------------------------------------------------------------------- search-container
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const suggestionsList = document.getElementById('suggestions-list');

let allTexts = [];
let selectedIndex = -1;

window.addEventListener('DOMContentLoaded', () => {
  const headings = document.querySelectorAll('section h2');
  const titles = document.querySelectorAll('.home-card h3');
  allTexts = [...headings, ...titles].map(el => el.textContent.trim());

  toggleSearchButton(); // disable button initially
});

searchInput.addEventListener('input', () => {
  updateSuggestions();
  toggleSearchButton();
});

function toggleSearchButton() {
  const inputValue = searchInput.value.trim();
  searchButton.disabled = inputValue === '';
}

function updateSuggestions() {
  const query = searchInput.value.trim().toLowerCase();
  suggestionsList.innerHTML = '';
  selectedIndex = -1;

  if (!query) return;

  const matches = allTexts.filter(text => text.toLowerCase().includes(query));

  matches.slice(0, 5).forEach(match => {
    const li = document.createElement('li');
    li.textContent = match;
    li.addEventListener('click', () => {
      searchInput.value = match;
      suggestionsList.innerHTML = '';
      toggleSearchButton();
      performSearch();
    });
    suggestionsList.appendChild(li);
  });
}

searchInput.addEventListener('keydown', e => {
  const items = suggestionsList.querySelectorAll('li');

  if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (items.length > 0) {
      selectedIndex = (selectedIndex + 1) % items.length;
      updateActiveSuggestion(items);
    }
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (items.length > 0) {
      selectedIndex = (selectedIndex - 1 + items.length) % items.length;
      updateActiveSuggestion(items);
    }
  } else if (e.key === 'Enter') {
    if (searchInput.value.trim() === '') return;

    if (selectedIndex >= 0 && items[selectedIndex]) {
      searchInput.value = items[selectedIndex].textContent;
      suggestionsList.innerHTML = '';
    }
    performSearch();
  }
});

function updateActiveSuggestion(items) {
  items.forEach((item, index) => {
    item.classList.toggle('active', index === selectedIndex);
  });
}

searchInput.addEventListener('blur', () => {
  setTimeout(() => suggestionsList.innerHTML = '', 150);
});

searchButton.addEventListener('click', () => {
  if (searchInput.value.trim() === '') return;
  suggestionsList.innerHTML = '';
  performSearch();
});

function performSearch() {
  const query = searchInput.value.trim().toLowerCase();
  if (query === '') return;

  const headings = document.querySelectorAll('section h2');
  const titles = document.querySelectorAll('.home-card h3');

  let foundMatch = false;
  let firstMatchElement = null;

  // Clear existing highlights
  document.querySelectorAll('.highlighted').forEach(el => {
    el.classList.remove('highlighted', 'fading-out');
  });

  const matchedElements = [];

  headings.forEach(heading => {
    if (heading.textContent.trim().toLowerCase().includes(query)) {
      heading.classList.add('highlighted');
      matchedElements.push(heading);
      if (!foundMatch) firstMatchElement = heading;
      foundMatch = true;
    }
  });

  titles.forEach(title => {
    if (title.textContent.trim().toLowerCase().includes(query)) {
      title.classList.add('highlighted');
      matchedElements.push(title);
      if (!foundMatch) firstMatchElement = title;
      foundMatch = true;
    }
  });

  if (firstMatchElement) {
    firstMatchElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  if (!foundMatch) {
    alert('No match found!');
    return;
  }

  // Fade only the background after 3 seconds
  setTimeout(() => {
    matchedElements.forEach(el => el.classList.add('fading-out'));
    setTimeout(() => {
      matchedElements.forEach(el => el.classList.remove('highlighted', 'fading-out'));
    }, 1000); // match CSS transition time
  }, 3000); // delay before fade
}












// ------------------------------------------------------------------------- popular-homes carousel-wrapper
document.querySelectorAll('.carousel-wrapper').forEach(wrapper => {
  const carousel = wrapper.querySelector('.homes-carousel');
  const leftArrow = wrapper.querySelector('.carousel-arrow.left');
  const rightArrow = wrapper.querySelector('.carousel-arrow.right');
  const scrollAmount = 300;

  // Arrow scroll
  leftArrow.onclick = () => {
    carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  };
  rightArrow.onclick = () => {
    carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  // Hide/show arrows
  function updateArrowVisibility() {
    const maxScroll = carousel.scrollWidth - carousel.clientWidth;
    leftArrow.classList.toggle('hidden', carousel.scrollLeft <= 0);
    rightArrow.classList.toggle('hidden', carousel.scrollLeft >= maxScroll - 5);
  }

  carousel.addEventListener('scroll', updateArrowVisibility);
  window.addEventListener('load', updateArrowVisibility);
  updateArrowVisibility();

  // Mouse drag
  let isDragging = false;
  let startX, scrollLeft;

  carousel.addEventListener('mousedown', (e) => {
    isDragging = true;
    carousel.classList.add('dragging');
    startX = e.pageX - carousel.offsetLeft;
    scrollLeft = carousel.scrollLeft;
  });

  carousel.addEventListener('mouseleave', () => {
    isDragging = false;
    carousel.classList.remove('dragging');
  });

  carousel.addEventListener('mouseup', () => {
    isDragging = false;
    carousel.classList.remove('dragging');
  });

  carousel.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - carousel.offsetLeft;
    const walk = (x - startX) * 1.5;
    carousel.scrollLeft = scrollLeft - walk;
  });

  // Touch variables
  let touchStartX = 0;
  let touchStartTime = 0;
  let lastTouchX = 0;
  let touchVelocity = 0;
  let touchScrollLeft = 0;

  carousel.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].pageX;
    lastTouchX = touchStartX;
    touchStartTime = Date.now();
    touchVelocity = 0;
    touchScrollLeft = carousel.scrollLeft;
  });

  carousel.addEventListener('touchmove', (e) => {
    const x = e.touches[0].pageX;
    const dx = x - lastTouchX;
    lastTouchX = x;
    const walk = (x - touchStartX) * 1.3;
    carousel.scrollLeft = touchScrollLeft - walk;
    touchVelocity = dx;
  });

  carousel.addEventListener('touchend', () => {
    const items = carousel.querySelectorAll('.carousel-item');
    if (!items.length) return;

    const itemWidth = items[0].offsetWidth;
    const scrollLeft = carousel.scrollLeft;

    // Calculate nearest index
    const nearestIndex = Math.round(scrollLeft / itemWidth);
    const snapTo = nearestIndex * itemWidth;

    // Smooth scroll to snapped item
    carousel.scrollTo({ left: snapTo, behavior: 'smooth' });
  });
});
