import React from 'react';
import './ApiTable.css';

export interface PropItem {
  name: string;
  type: {
    name: string;
  };
  description: string;
  defaultValue: { value: string } | null;
  required: boolean;
}

export interface ApiTableProps {
  props: PropItem[];
}

export const ApiTable: React.FC<ApiTableProps> = ({ props: propItems }) => {
  if (propItems.length === 0) {
    return (
      <div className="api-table-empty">
        <p>No props found for this component.</p>
      </div>
    );
  }

  // Sort: required first, then alphabetical
  const sorted = [...propItems].sort((a, b) => {
    if (a.required !== b.required) return a.required ? -1 : 1;
    return a.name.localeCompare(b.name);
  });

  return (
    <div className="api-table-wrapper">
      <table className="api-table">
        <thead>
          <tr>
            <th className="api-table-col-prop">Prop</th>
            <th className="api-table-col-type">Type</th>
            <th className="api-table-col-default">Default</th>
            <th className="api-table-col-desc">Description</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((prop) => (
            <tr key={prop.name} className={prop.required ? 'api-table-row--required' : ''}>
              <td className="api-table-prop-name">
                <code>{prop.name}</code>
                {prop.required && (
                  <span className="api-table-required-badge" title="Required">
                    *
                  </span>
                )}
              </td>
              <td className="api-table-prop-type">
                <code>{prop.type.name}</code>
              </td>
              <td className="api-table-prop-default">
                {prop.defaultValue != null ? (
                  <code>{prop.defaultValue.value}</code>
                ) : (
                  <span className="api-table-no-default">—</span>
                )}
              </td>
              <td className="api-table-prop-desc">
                {prop.description || <span className="api-table-no-default">—</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
