/* LE LOGO DU SITE, À UN SEUL ENDROIT.
   Pour changer de logo, remplacer le dessin ci-dessous (le contenu d'un fichier SVG,
   balise <svg> comprise). Il apparaît alors dans l'en-tête, le pied de page,
   les pages de mentions et l'onglet du navigateur.
   - Dessiner avec currentColor pour qu'il prenne la couleur du texte autour.
   - Les classes g, p, a et o servent seulement à l'animation de l'en-tête :
     un nouveau logo qui ne les a pas s'affiche simplement sans animation.
   Logo actuel : piste 2, « axe incliné à 23,5° » (version « mini », lisible en petit).
   L'anneau prend la couleur du texte ; le centre et l'axe prennent --logo-accent. */
const LOGO_SVG = `<svg viewBox="-267.4 -248.7 497.5 497.5" aria-hidden="true">
  <path fill="currentColor" d="M-86.12 105.27 -110.69 161.78C-162.2 126.46 -196 67.18 -196 0C-196 -108.25 -108.25 -196 0 -196C14.71 -196 29.05 -194.38 42.84 -191.31L18.26 -134.78C12.29 -135.59 6.19 -136 0 -136C-75.11 -136 -136 -75.11 -136 0C-136 42.43 -116.57 80.33 -86.12 105.27ZM110.03 79.94 158.58 115.21C122.95 164.17 65.19 196 0 196C-14.71 196 -29.05 194.38 -42.84 191.31L-18.26 134.78C-12.29 135.59 -6.19 136 0 136C45.23 136 85.31 113.92 110.03 79.94ZM86.12 -105.27 110.69 -161.78C129.18 -149.1 145.4 -133.33 158.58 -115.21L110.03 -79.94C103.17 -89.37 95.13 -97.89 86.12 -105.27Z"/>
  <path style="fill:var(--logo-accent,#c9a55a)" d="M91 0C91 50.26 50.26 91 0 91C-6.89 91 -13.61 90.23 -20.07 88.78L-54.83 168.73C-47.94 176.21 -43.73 186.2 -43.73 197.17C-43.73 220.36 -62.54 239.17 -85.73 239.17C-108.93 239.17 -127.73 220.36 -127.73 197.17C-127.73 174.06 -109.08 155.32 -86.01 155.17L-51.24 75.21C-61.64 68.11 -70.49 58.92 -77.18 48.23L-34.77 21.73C-33.5 23.76 -32.06 25.67 -30.47 27.44L-0.71 -40.99C-10.98 -40.82 -20.33 -36.87 -27.43 -30.47L-60.89 -67.63C-44.77 -82.16 -23.42 -91 0 -91C6.89 -91 13.61 -90.23 20.07 -88.78L54.83 -168.73C47.94 -176.21 43.73 -186.2 43.73 -197.17C43.73 -220.36 62.54 -239.17 85.73 -239.17C108.93 -239.17 127.73 -220.36 127.73 -197.17C127.73 -174.06 109.08 -155.32 86.01 -155.17L51.24 -75.21C75.24 -58.83 91 -31.25 91 0ZM0.71 40.99C23.03 40.61 41 22.41 41 0C41 -10.55 37.01 -20.17 30.47 -27.44Z"/>
</svg>`;

/* Couleurs du logo dans l'onglet du navigateur (versions « fond clair » de la planche). */
const LOGO_COULEUR_ONGLET = '#143524';
const LOGO_ACCENT_ONGLET = '#B27712';

document.querySelectorAll('[data-logo]').forEach(el => {
  el.innerHTML = LOGO_SVG;
  const svg = el.firstElementChild;
  if (!svg) return;
  svg.removeAttribute('width'); svg.removeAttribute('height');
  svg.style.height = '100%'; svg.style.width = 'auto';
  if (el.dataset.logo === 'anime') svg.classList.add('logo-anime');
});

{
  const icone = (LOGO_SVG.includes('xmlns=') ? LOGO_SVG : LOGO_SVG.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')).replaceAll('currentColor', LOGO_COULEUR_ONGLET).replace(/var\(--logo-accent,[^)]*\)/g, LOGO_ACCENT_ONGLET);
  const lien = document.createElement('link');
  lien.rel = 'icon'; lien.type = 'image/svg+xml';
  lien.href = 'data:image/svg+xml,' + encodeURIComponent(icone);
  document.head.appendChild(lien);
}
