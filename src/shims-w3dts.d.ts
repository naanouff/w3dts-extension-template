/**
 * Ambient stubs so the template builds without published @naanouff peers (CI / first clone).
 * Prefer installing `@naanouff/w3dts-editor-ui` + `@naanouff/w3dts-viewer-extensions` when available
 * for full typings — then delete or narrow this file.
 */
declare module '@naanouff/w3dts-viewer-extensions' {
  export const EXTENSION_UI_OPEN_CONTRIBUTED_PANEL: string;
  export type ViewerExtensionContext = {
    extensionId: string;
    registerPanel: (descriptor: {
      panelId: string;
      title: string;
      order?: number;
      render: () => unknown;
    }) => void;
    registerMenu: (descriptor: {
      menuId: string;
      label: string;
      placement: string;
      order?: number;
      onAction: () => void;
    }) => void;
    registerScriptGraphNode: (descriptor: {
      nodeType: string;
      editorDefinition: unknown;
      registerRuntime: (registry: unknown) => void;
    }) => void;
    registerLoader: (descriptor: {
      extensions: string[];
      createLoader: () => { load: (...args: unknown[]) => Promise<unknown> };
    }) => void;
    emitUi: (event: string, payload?: unknown) => void;
    logger: { info: (channel: unknown, message: string) => void };
  };
}

declare module '@naanouff/w3dts-editor-ui' {
  import type { FC, ReactNode } from 'react';
  export const Panel: FC<{
    title: string;
    collapsible?: boolean;
    defaultCollapsed?: boolean;
    children?: ReactNode;
  }>;
}
