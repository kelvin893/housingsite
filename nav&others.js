  //-------------------------------------------------------------- Toggle menu
const toggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const dropdownLinks = document.querySelectorAll('.dropdown > a');
const navbar = document.getElementById('navbar');

// Toggle entire mobile menu
toggle.addEventListener('click', (e) => {
  e.stopPropagation();
  navLinks.classList.toggle('active');
});

// Mobile dropdown toggle on click
dropdownLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      const menu = link.nextElementSibling;

      // Close any other open dropdowns
      document.querySelectorAll('.dropdown-menu.active').forEach(openMenu => {
        if (openMenu !== menu) openMenu.classList.remove('active');
      });

      menu.classList.toggle('active');
    }
  });
});

// Close menu if clicking outside
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navLinks.classList.remove('active');
    document.querySelectorAll('.dropdown-menu.active').forEach(menu => {
      menu.classList.remove('active');
    });
  }
});

// Hide navbar on scroll down
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  navbar.style.top = currentScroll > lastScroll ? "-60px" : "0";
  lastScroll = currentScroll;
});











     //------------------------------------------------------------------------ Animation slide right and left constantly running
    // const slideObserver = new IntersectionObserver((entries) => {
    //     entries.forEach((entry) => {
    //         console.log(entry);
    //         if (entry.isIntersecting) {
    //             entry.target.classList.add('show');
    //         } else {
    //             entry.target.classList.remove('show');
    //         }
    //     });
    // });
    
    // const hiddenElements = document.querySelectorAll('.hidden-left, .hidden-right');
    // hiddenElements.forEach((el) => slideObserver.observe(el));


     //------------------------------------------------------------------------ Animation slide right and left running once
const slideObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // Add the class once when it appears
      entry.target.classList.add('show');

      // Stop observing this element after the animation triggers
      observer.unobserve(entry.target);
    }
  });
});

const hiddenElements = document.querySelectorAll('.hidden-left, .hidden-right');
hiddenElements.forEach((el) => slideObserver.observe(el));







  ////-------------------------------------------------------------- pop-up-text animation constant 
document.addEventListener("DOMContentLoaded", () => {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            } else {
                entry.target.classList.remove("visible");
            }
        });
    }, observerOptions);

    const textElements = document.querySelectorAll(".pop-up-text");
    textElements.forEach(element => observer.observe(element));
});








     ////-------------------------------------------------------------- countdown animation effect
 const counters = document.querySelectorAll('.about-stats h3');
  const speed = 200;

  const animateStats = () => {
    counters.forEach(counter => {
      const target = parseFloat(counter.getAttribute('data-target'));
      const suffix = counter.getAttribute('data-suffix') || '';
      let count = 0;

      const updateCount = () => {
        const increment = target / speed;
        count += increment;

        if (count < target) {
          counter.innerText = `${count.toFixed(1)}${suffix}`;
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = `${target}${suffix}`;
        }
      };

      updateCount();
    });
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateStats();
        observer.disconnect(); // only run once
      }
    });
  }, { threshold: 0.5 });

  observer.observe(document.querySelector('.about-stats'));