/* LE LOGO DU SITE, À UN SEUL ENDROIT.
   Pour changer de logo, remplacer le dessin ci-dessous (le contenu d'un fichier SVG,
   balise <svg> comprise). Il apparaît alors dans l'en-tête, le pied de page,
   les pages de mentions et l'onglet du navigateur.
   - Dessiner avec currentColor pour qu'il prenne la couleur du texte autour.
   - Les classes g, p, a et o servent seulement à l'animation de l'en-tête :
     un nouveau logo qui ne les a pas s'affiche simplement sans animation.
   Logo actuel : celui du logiciel (logoCropcycle() dans Static/bandeau.js). */
const LOGO_SVG = `<svg viewBox="0 0 100 120" fill="none" stroke="currentColor" stroke-width="9" aria-hidden="true">
  <path class="g" d="M75.5 85.5 A36 36 0 1 1 75.5 34.5"/>
  <path class="p" d="M38 48 A17 17 0 1 1 38 72"/>
  <g class="a"><path d="M50 12 V108" stroke-width="3"/><circle cx="50" cy="10" r="5" fill="currentColor" stroke="none"/><circle cx="50" cy="110" r="5" fill="currentColor" stroke="none"/></g>
  <circle class="o" cx="50" cy="60" r="7" fill="currentColor" stroke="none"/>
</svg>`;

/* Couleur du logo dans l'onglet du navigateur. */
const LOGO_COULEUR_ONGLET = '#c9a55a';

document.querySelectorAll('[data-logo]').forEach(el => {
  el.innerHTML = LOGO_SVG;
  const svg = el.firstElementChild;
  if (!svg) return;
  svg.removeAttribute('width'); svg.removeAttribute('height');
  svg.style.height = '100%'; svg.style.width = 'auto';
  if (el.dataset.logo === 'anime') svg.classList.add('logo-anime');
});

{
  const icone = (LOGO_SVG.includes('xmlns=') ? LOGO_SVG : LOGO_SVG.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')).replaceAll('currentColor', LOGO_COULEUR_ONGLET);
  const lien = document.createElement('link');
  lien.rel = 'icon'; lien.type = 'image/svg+xml';
  lien.href = 'data:image/svg+xml,' + encodeURIComponent(icone);
  document.head.appendChild(lien);
}
