/**
 * Applies the stored theme before first paint to avoid a flash of the wrong theme.
 * Light is the default; dark is applied only when the visitor has chosen it.
 */
const script = `(function(){try{if(localStorage.getItem('theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
