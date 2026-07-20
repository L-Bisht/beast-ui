import React from 'react';
import { Outlet } from 'react-router-dom';
import { ComponentTabs } from '../ComponentTabs/ComponentTabs';

export interface ComponentPageLayoutProps {
  /** Lowercase component name, e.g. "alert" */
  name: string;
}

/**
 * Wraps a component's doc and api sub-routes with the tab navigation header.
 */
export function ComponentPageLayout({ name }: ComponentPageLayoutProps) {
  return (
    <div>
      <ComponentTabs name={name} />
      <Outlet />
    </div>
  );
}
