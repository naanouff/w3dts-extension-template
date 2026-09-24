/**
 * W3DTS extension starter — panel + Tools menu + script graph node.
 * Peers (React, editor-ui, viewer-extensions) are external; the viewer-editor
 * host resolves them via its import map (same React instance).
 */
import { Panel } from '@naanouff/w3dts-editor-ui';
import {
  EXTENSION_UI_OPEN_CONTRIBUTED_PANEL,
  type ViewerExtensionContext,
} from '@naanouff/w3dts-viewer-extensions';

function StarterPanelBody() {
  return (
    <div className="h-full overflow-auto space-y-3 p-2">
      <Panel title="Starter" collapsible defaultCollapsed={false}>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Built with <code>@naanouff/w3dts-editor-ui</code>. Replace this panel with your UI.
        </p>
      </Panel>
    </div>
  );
}

export function activate(ctx: ViewerExtensionContext): void {
  ctx.registerPanel({
    panelId: 'hello',
    title: 'Extension starter',
    order: 10,
    render: () => <StarterPanelBody />,
  });

  ctx.registerMenu({
    menuId: 'openStarter',
    label: 'Open extension starter panel',
    placement: 'tools',
    order: 10,
    onAction: () => {
      ctx.emitUi(EXTENSION_UI_OPEN_CONTRIBUTED_PANEL, {
        extensionId: ctx.extensionId,
        panelId: 'hello',
      });
    },
  });

  ctx.registerScriptGraphNode({
    nodeType: 'StarterHelloPing',
    editorDefinition: {
      label: 'Starter Hello Ping',
      category: 'Extensions',
      accentColor: '#94a3b8',
      inputs: [],
      outputs: [{ id: 'value', name: 'Value', type: 'boolean' }],
    },
    registerRuntime: (registry) => {
      const reg = registry as {
        register: (handler: { type: string; kind: 'pure'; evaluate: () => boolean }) => void;
      };
      reg.register({
        type: 'StarterHelloPing',
        kind: 'pure',
        evaluate: () => true,
      });
    },
  });
}
