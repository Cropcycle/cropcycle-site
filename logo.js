/* LE LOGO DU SITE, À UN SEUL ENDROIT.
   Pour changer de logo, remplacer le dessin ci-dessous (le contenu d'un fichier SVG,
   balise <svg> comprise). Il apparaît alors dans l'en-tête, le pied de page,
   les pages de mentions et l'onglet du navigateur.
   - Les classes g, p, a et o servent seulement à l'animation de l'en-tête
     (g anneau, p petit C, a axe, o point central) : un nouveau logo qui ne
     les a pas s'affiche simplement sans animation.
   Logo actuel : piste 2, « axe incliné à 23,5° », dessin identique au fichier
   2-symbole de la planche, découpé en pièces pour l'animation.
   Couleurs : --logo-anneau et --logo-accent (crème et or sur fond sombre,
   vert et or foncé sur fond clair), définies dans les pages. */
const LOGO_SVG = `<svg viewBox="-322.5 -301.9 603.8 603.8" aria-hidden="true">
  <path class="g" style="fill:var(--logo-anneau,#143524)" d="M-80.21 126.78 -97.92 167.51C-155.4 133.84 -194 71.43 -194 0C-194 -107.14 -107.14 -194 0 -194C19.37 -194 38.09 -191.16 55.74 -185.87L38.03 -145.14C25.88 -148.31 13.14 -150 0 -150C-82.84 -150 -150 -82.84 -150 0C-150 53.34 -122.15 100.18 -80.21 126.78ZM118.21 92.35 152.88 119.44C117.37 164.83 62.09 194 0 194C-19.37 194 -38.09 191.16 -55.74 185.87L-38.03 145.14C-25.88 148.31 -13.14 150 0 150C48.01 150 90.75 127.44 118.21 92.35ZM80.21 -126.78 97.92 -167.51C119.14 -155.08 137.8 -138.72 152.88 -119.44L118.21 -92.35C107.62 -105.88 94.76 -117.55 80.21 -126.78Z"/>
  <path class="p" fill="none" style="stroke:var(--logo-accent,#B27712)" stroke-width="44" d="M-51.60 -63.73A82 82 0 1 1 -67.17 47.03"/>
  <g class="a" style="fill:var(--logo-accent,#B27712)"><path style="stroke:var(--logo-accent,#B27712)" stroke-width="20" d="M-99.69 229.27 99.69 -229.27"/><circle cx="-99.69" cy="229.27" r="31"/><circle cx="99.69" cy="-229.27" r="31"/></g>
  <circle class="o" style="fill:var(--logo-accent,#B27712)" r="38"/>
</svg>`;

/* Dans l'onglet du navigateur, le logo prend ses couleurs « fond clair ». */

document.querySelectorAll('[data-logo]').forEach(el => {
  el.innerHTML = LOGO_SVG;
  const svg = el.firstElementChild;
  if (!svg) return;
  svg.removeAttribute('width'); svg.removeAttribute('height');
  svg.style.height = '100%'; svg.style.width = 'auto';
  if (el.dataset.logo === 'anime') svg.classList.add('logo-anime');
});

{
  const icone = (LOGO_SVG.includes('xmlns=') ? LOGO_SVG : LOGO_SVG.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')).replace(/var\(--[a-z-]+,([^)]*)\)/g, '$1');
  const lien = document.createElement('link');
  lien.rel = 'icon'; lien.type = 'image/svg+xml';
  lien.href = 'data:image/svg+xml,' + encodeURIComponent(icone);
  document.head.appendChild(lien);
}
