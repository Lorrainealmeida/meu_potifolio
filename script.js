// Inject SVG filter for scribble texture effect
const svgNS = 'http://www.w3.org/2000/svg';

const svgEl = document.createElementNS(svgNS, 'svg');
svgEl.setAttribute('class', 'svg-filters');
svgEl.setAttribute('aria-hidden', 'true');
svgEl.innerHTML = `
  <defs>
    <filter id="scribble-filter" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.04 0.07" numOctaves="3" seed="2" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
`;
document.body.appendChild(svgEl);

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// "Você" badge follows cursor loosely
const badge = document.querySelector('.voce-badge');
let mouseX = 0, mouseY = 0;
let badgeX = 0, badgeY = 0;
let animating = false;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (!animating) {
    animating = true;
    requestAnimationFrame(trackCursor);
  }
});

function trackCursor() {
  if (!badge) return;

  const hero = document.querySelector('.hero');
  if (!hero) return;

  const heroRect = hero.getBoundingClientRect();

  // Keep badge within hero bounds with some padding
  const relX = mouseX - heroRect.left;
  const relY = mouseY - heroRect.top;

  const targetX = Math.max(0, Math.min(relX - 60, heroRect.width - 140));
  const targetY = Math.max(0, Math.min(relY - 30, heroRect.height - 60));

  // Lerp for smooth follow
  badgeX += (targetX - badgeX) * 0.06;
  badgeY += (targetY - badgeY) * 0.06;

  badge.style.left = badgeX + 'px';
  badge.style.top = badgeY + 'px';
  badge.style.right = 'auto';

  if (Math.abs(targetX - badgeX) > 0.5 || Math.abs(targetY - badgeY) > 0.5) {
    requestAnimationFrame(trackCursor);
  } else {
    animating = false;
  }
}
