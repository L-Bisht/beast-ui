import React from 'react';
import { Alert } from '@beast-ui/core';
import { ApiTable } from '../../../components/ApiTable/ApiTable';
import type { PropItem } from '../../../components/ApiTable/ApiTable';

/**
 * Static fallback props for when the Vite docgen plugin hasn't run
 * (e.g., in vitest or when tree-shaken). These mirror AlertProps exactly.
 */
const ALERT_STATIC_PROPS: PropItem[] = [
  {
    name: 'severity',
    type: { name: '"default" | "info" | "success" | "warning" | "danger"' },
    description: 'Controls the visual colour scheme and the default icon of the alert.',
    defaultValue: { value: '"default"' },
    required: false,
  },
  {
    name: 'variant',
    type: { name: '"solid" | "outlined" | "soft" | "glass"' },
    description: 'Visual style of the alert surface.',
    defaultValue: { value: '"soft"' },
    required: false,
  },
  {
    name: 'title',
    type: { name: 'ReactNode' },
    description: 'Optional heading rendered above the body content.',
    defaultValue: null,
    required: false,
  },
  {
    name: 'icon',
    type: { name: 'ReactNode | false' },
    description: 'Override the default severity icon. Pass `false` to hide the icon entirely.',
    defaultValue: null,
    required: false,
  },
  {
    name: 'closable',
    type: { name: 'boolean' },
    description: 'When `true`, a close button is rendered. Use together with `onClose`.',
    defaultValue: null,
    required: false,
  },
  {
    name: 'onClose',
    type: { name: '() => void' },
    description: 'Callback fired when the close button is clicked.',
    defaultValue: null,
    required: false,
  },
];

/**
 * Reads prop metadata injected by the react-docgen Vite plugin.
 * Falls back to the static definition if __docgenInfo is absent.
 */
function getAlertProps(): PropItem[] {
   
  const docgenInfo = (Alert as any).__docgenInfo;
  if (docgenInfo?.props) {
    return Object.values(docgenInfo.props) as PropItem[];
  }
  return ALERT_STATIC_PROPS;
}

export default function AlertApi() {
  const props = getAlertProps();
  return (
    <div>
      <h2 style={{ marginBottom: '0.5rem', marginTop: 0 }}>Alert — Props</h2>
      <p style={{ color: 'var(--beast-color-text-secondary)', marginBottom: '1.5rem', fontSize: '14px' }}>
        The <code>Alert</code> component accepts the following props in addition to all native{' '}
        <code>HTMLDivElement</code> attributes (except <code>title</code>, which is overridden).
      </p>
      <ApiTable props={props} />
    </div>
  );
}
