import { render, screen, within } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ApiTable } from './ApiTable';
import type { PropItem } from './ApiTable';

const ALERT_PROPS: PropItem[] = [
  {
    name: 'severity',
    type: { name: '"default" | "info" | "success" | "warning" | "danger"' },
    description: 'Controls the colour and icon of the alert.',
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
    name: 'onClose',
    type: { name: '() => void' },
    description: 'Callback fired when the close button is clicked.',
    defaultValue: null,
    required: false,
  },
  {
    name: 'title',
    type: { name: 'ReactNode' },
    description: 'Optional title displayed above the body.',
    defaultValue: null,
    required: false,
  },
];

const REQUIRED_PROP: PropItem = {
  name: 'children',
  type: { name: 'ReactNode' },
  description: 'Content of the alert.',
  defaultValue: null,
  required: true,
};

describe('ApiTable', () => {
  it('renders a row for each prop', () => {
    render(<ApiTable props={ALERT_PROPS} />);

    // Each prop name should appear in the document
    for (const p of ALERT_PROPS) {
      expect(screen.getByText(p.name)).toBeInTheDocument();
    }
  });

  it('renders column headers', () => {
    render(<ApiTable props={ALERT_PROPS} />);

    const headers = screen.getAllByRole('columnheader').map((h) => h.textContent!.trim().toLowerCase());
    expect(headers).toContain('prop');
    expect(headers).toContain('type');
    expect(headers).toContain('default');
    expect(headers).toContain('description');
  });

  it('displays the default value when present', () => {
    render(<ApiTable props={ALERT_PROPS} />);

    // "default" is the default for severity
    expect(screen.getByText('"default"')).toBeInTheDocument();
    expect(screen.getByText('"soft"')).toBeInTheDocument();
  });

  it('shows a dash (—) when there is no default value', () => {
    render(<ApiTable props={ALERT_PROPS} />);

    const dashes = screen.getAllByText('—');
    // onClose and title both have no default
    expect(dashes.length).toBeGreaterThanOrEqual(2);
  });

  it('renders the required star for required props', () => {
    render(<ApiTable props={[REQUIRED_PROP, ...ALERT_PROPS]} />);

    const requiredStar = screen.getByTitle('Required');
    expect(requiredStar).toBeInTheDocument();
    expect(requiredStar).toHaveTextContent('*');
  });

  it('sorts required props before optional ones', () => {
    render(<ApiTable props={[...ALERT_PROPS, REQUIRED_PROP]} />);

    const rows = screen.getAllByRole('row');
    // First data row (index 1, after header) should be the required "children" prop
    const firstDataRow = rows[1];
    expect(within(firstDataRow).getByText('children')).toBeInTheDocument();
  });

  it('renders an empty state when no props are provided', () => {
    render(<ApiTable props={[]} />);

    expect(screen.getByText(/no props found/i)).toBeInTheDocument();
  });

  it('renders prop descriptions', () => {
    render(<ApiTable props={ALERT_PROPS} />);

    expect(
      screen.getByText('Controls the colour and icon of the alert.')
    ).toBeInTheDocument();
  });

  it('renders prop types', () => {
    render(<ApiTable props={ALERT_PROPS} />);

    expect(screen.getByText('() => void')).toBeInTheDocument();
  });
});
