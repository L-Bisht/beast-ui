import React from 'react';
import { NavLink } from 'react-router-dom';
import './ComponentTabs.css';

export interface ComponentTabsProps {
  /** The lowercase component name, e.g. "alert" */
  name: string;
}

export const ComponentTabs: React.FC<ComponentTabsProps> = ({ name }) => {
  const base = `/components/${name}`;

  return (
    <nav className="component-tabs" aria-label="Component documentation tabs">
      <NavLink
        id={`tab-docs-${name}`}
        to={base}
        end
        className={({ isActive }) =>
          ['component-tab', isActive ? 'component-tab--active' : ''].filter(Boolean).join(' ')
        }
      >
        Docs
      </NavLink>
      <NavLink
        id={`tab-api-${name}`}
        to={`${base}/api`}
        className={({ isActive }) =>
          ['component-tab', isActive ? 'component-tab--active' : ''].filter(Boolean).join(' ')
        }
      >
        API
      </NavLink>
    </nav>
  );
};
