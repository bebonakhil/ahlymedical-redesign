import './style.css'
import gsap from 'gsap'

// --- 1. UI Sound Effects Setup ---
// Using HTML5 Web Audio API to create synthetic, professional UI sounds
// This avoids needing external mp3 files and ensures instant load
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playHoverSound() {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(400, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(600, audioCtx.currentTime + 0.1);
  
  gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
  gainNode.gain.linearRampToValueAtTime(0.05, audioCtx.currentTime + 0.05); // Very quiet
  gainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.1);
  
  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + 0.1);
}

function playClickSound() {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(300, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.15);
  
  gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
  gainNode.gain.linearRampToValueAtTime(0.1, audioCtx.currentTime + 0.02);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
  
  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + 0.15);
}

// Bind sounds to elements
document.querySelectorAll('.ui-sound-hover').forEach(el => {
  el.addEventListener('mouseenter', playHoverSound);
});

document.querySelectorAll('.ui-sound-click').forEach(el => {
  el.addEventListener('click', playClickSound);
});

// --- 2. GSAP Animations ---

// Initial load animations
window.addEventListener('load', () => {
  const tl = gsap.timeline();

  // Navbar fade in
  tl.fromTo('.gsap-nav', 
    { y: -50, opacity: 0 }, 
    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
  );

  // Hero section staggering
  tl.fromTo('.gsap-hero-title',
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
    '-=0.4'
  );

  tl.fromTo('.gsap-hero-text',
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
    '-=0.6'
  );

  tl.fromTo('.gsap-hero-btns',
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
    '-=0.6'
  );

  // Scroll animations for cards (Intersection Observer logic simplified with GSAP later)
  // For now, animate cards on load if in view, or we can use ScrollTrigger
  // But to keep it light without adding extra GSAP plugins just yet:
  gsap.fromTo('.gsap-fade-up',
    { y: 50, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'power3.out', delay: 0.5 }
  );
});
