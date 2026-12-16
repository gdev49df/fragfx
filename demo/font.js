// Выбор шрифта для меню и оверлея. Разработано gDev.
(function () {
  const FAMILY = { manrope: 'Manrope Variable', inter: 'Inter Variable', montserrat: 'Montserrat Variable', exo2: 'Exo 2 Variable', comfortaa: 'Comfortaa Variable', unbounded: 'Unbounded Variable', minecraft: 'Minecraft' };
  let loaded = '';
  window.FONT_CHOICES = [['manrope', 'Manrope'], ['inter', 'Inter'], ['montserrat', 'Montserrat'], ['exo2', 'Exo 2'], ['comfortaa', 'Comfortaa'], ['unbounded', 'Unbounded'], ['minecraft', 'Minecraft'], ['custom', 'Свой файл']];
  window.applyFont = async function (S) {
    let fam = FAMILY[S.font] || FAMILY.manrope;
    if (S.font === 'custom' && S.fontFile) {
      try {
        if (loaded !== S.fontFile) {
          const url = await window.fx.fileUrl(S.fontFile);
          const face = new FontFace('FragFX Custom', `url("${url}")`);
          await face.load();
          document.fonts.add(face);
          loaded = S.fontFile;
        }
        fam = 'FragFX Custom';
      } catch { /* файл недоступен — остаётся шрифт по умолчанию */ }
    }
    document.documentElement.style.setProperty('--font', `"${fam}", "Segoe UI", system-ui, sans-serif`);
  };
})();
