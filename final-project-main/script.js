const slider = document.querySelector('.testimonial-slider');
const items = document.querySelectorAll('.testimonial-item');
let currentIndex = 0;

function showNextTestimonial() {
    currentIndex++;
    if(currentIndex >= items.length) currentIndex = 0;
    slider.style.transform = `translateX(-${currentIndex * 100}%)`;
}

setInterval(showNextTestimonial, 5000); // slides every 3 seconds


// about us
// Fade-in animation when scrolling
document.addEventListener("DOMContentLoaded", () => {
    const rows = document.querySelectorAll(".about-row");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                }
            });
        },
        { threshold: 0.2 }
    );

    rows.forEach((row) => observer.observe(row));
});



// script.js
document.querySelectorAll('.stat-box h2').forEach(el => {
let end = parseInt(el.textContent);
let count = 0;
let step = end / 50;
let interval = setInterval(() => {
count += step;
if (count >= end) {
count = end;
clearInterval(interval);
}
el.textContent = Math.floor(count) + "+";
}, 40);
});



let current = 0;
const testimonials = document.querySelectorAll('.testimonial');

function showTestimonial(index) {
  testimonials.forEach((t, i) => {
    t.classList.toggle('active', i === index);
  });
}

function nextTestimonial() {
  current = (current + 1) % testimonials.length;
  showTestimonial(current);
}

function prevTestimonial() {
  current = (current - 1 + testimonials.length) % testimonials.length;
  showTestimonial(current);
}

// Bind buttons
document.getElementById('next').addEventListener('click', nextTestimonial);
document.getElementById('prev').addEventListener('click', prevTestimonial);

// Auto-slide every 5 seconds
setInterval(nextTestimonial, 5000);

