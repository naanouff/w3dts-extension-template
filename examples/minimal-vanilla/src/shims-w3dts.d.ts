/**
 * Ambient stubs for CI / clone without published peers.
 */
declare module '@naanouff/w3dts-viewer-extensions' {
  export type ViewerExtensionContext = {
    extensionId: string;
    registerMenu: (descriptor: {
      menuId: string;
      label: string;
      placement: string;
      order?: number;
      onAction: () => void;
    }) => void;
    registerLoader: (descriptor: {
      extensions: string[];
      createLoader: () => { load: (...args: unknown[]) => Promise<unknown> };
    }) => void;
  };
}
