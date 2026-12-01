/**
 * Light and dark are both designed; the visitor's system setting chooses.
 * This runs before paint so there is no flash of the wrong theme, and it sets
 * the class the `dark:` variant in globals.css keys off.
 */
export const themeScript =
  `(function(){try{document.documentElement.classList.toggle('dark',` +
  `window.matchMedia('(prefers-color-scheme: dark)').matches);}catch(e){}})();`;
