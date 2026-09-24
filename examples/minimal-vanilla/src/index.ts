/**
 * Minimal vanilla extension — no React / editor-ui.
 * Registers a stub loader and a Tools menu item.
 */
import type { ViewerExtensionContext } from '@naanouff/w3dts-viewer-extensions';

export function activate(ctx: ViewerExtensionContext): void {
  ctx.registerLoader({
    extensions: ['w3dtsmin'],
    createLoader: () => ({
      async load() {
        return null;
      },
    }),
  });

  ctx.registerMenu({
    menuId: 'pingMinimal',
    label: 'Minimal vanilla: ping console',
    placement: 'tools',
    order: 20,
    onAction: () => {
      console.info(`[${ctx.extensionId}] minimal-vanilla ping`);
    },
  });
}
