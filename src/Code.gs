/**
 * Sirve la aplicación web del Reloj de Ajedrez optimizada para dispositivos móviles.
 * @returns {GoogleAppsScript.HTML.HtmlOutput}
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Reloj de Ajedrez')
    .setFaviconUrl('https://raw.githubusercontent.com/isaacbegue/chess-clock-apps-script/main/assets/icon.png')
    .addMetaTag(
      'viewport',
      'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover'
    )
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
