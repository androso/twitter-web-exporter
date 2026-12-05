// The extension's manifest runs the bundle in the page world. It does not
// request privileged extension APIs; the on-page tab replaces userscript menus.
export const unsafeWindow = window;

export function GM_registerMenuCommand() {
  // No userscript manager is present in the WebExtension build.
}
