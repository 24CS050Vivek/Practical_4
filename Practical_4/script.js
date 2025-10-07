// --- Collapsible FAQs ---
const faqs = [
  { question: "What is a portal page?", answer: "A portal page serves as an entry point to multiple sections or features." },
  { question: "How can I add interactivity?", answer: "You can use JavaScript events and DOM manipulation." },
  { question: "What is DOM?", answer: "The Document Object Model allows JavaScript to interact with HTML elements dynamically." }
];

const faqSection = document.getElementById('faq-section');

faqs.forEach(item => {
  const faqDiv = document.createElement('div');
  faqDiv.classList.add('faq');
  faqDiv.innerHTML = `
    <div class="faq-question">${item.question}<span>+</span></div>
    <div class="faq-answer">${item.answer}</div>
  `;
  faqSection.appendChild(faqDiv);
});

// Toggle FAQ answer
document.querySelectorAll('.faq').forEach(faq => {
  faq.addEventListener('click', () => {
    faq.classList.toggle('active');
  });
});

// --- Popup Banner ---
const popup = document.getElementById('popup');
const overlay = document.getElementById('overlay');
const showPopup = document.getElementById('showPopup');
const closePopup = document.getElementById('closePopup');

showPopup.addEventListener('click', () => {
  popup.classList.add('active');
  overlay.classList.add('active');
});

closePopup.addEventListener('click', () => {
  popup.classList.remove('active');
  overlay.classList.remove('active');
});

// --- Image Slider ---
const images = [
  "https://picsum.photos/800/300?random=1",
  "https://picsum.photos/800/300?random=2",
  "https://picsum.photos/800/300?random=3"
];
let index = 0;
const slide = document.getElementById('slide');
const next = document.getElementById('next');
const prev = document.getElementById('prev');

next.addEventListener('click', () => {
  index = (index + 1) % images.length;
  slide.src = images[index];
});

prev.addEventListener('click', () => {
  index = (index - 1 + images.length) % images.length;
  slide.src = images[index];
});
