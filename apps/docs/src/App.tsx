import TooltipDocs from './pages/docs/Tooltip/Tooltip.mdx';
import ToastDocs from './pages/docs/Toast/Toast.mdx';
import TextDocs from './pages/docs/Text/Text.mdx';
import TagDocs from './pages/docs/Tag/Tag.mdx';
import TabsDocs from './pages/docs/Tabs/Tabs.mdx';
import SwitchDocs from './pages/docs/Switch/Switch.mdx';
import SurfaceDocs from './pages/docs/Surface/Surface.mdx';
import SpinnerDocs from './pages/docs/Spinner/Spinner.mdx';
import SkeletonDocs from './pages/docs/Skeleton/Skeleton.mdx';
import SelectDocs from './pages/docs/Select/Select.mdx';
import RadioDocs from './pages/docs/Radio/Radio.mdx';
import ProgressDocs from './pages/docs/Progress/Progress.mdx';
import MenuDocs from './pages/docs/Menu/Menu.mdx';
import LinkDocs from './pages/docs/Link/Link.mdx';
import LatticeDocs from './pages/docs/Lattice/Lattice.mdx';
import InputDocs from './pages/docs/Input/Input.mdx';
import FrameDocs from './pages/docs/Frame/Frame.mdx';
import FlexDocs from './pages/docs/Flex/Flex.mdx';
import DrawerDocs from './pages/docs/Drawer/Drawer.mdx';
import DividerDocs from './pages/docs/Divider/Divider.mdx';
import DialogDocs from './pages/docs/Dialog/Dialog.mdx';
import ContainerDocs from './pages/docs/Container/Container.mdx';
import CollapsibleDocs from './pages/docs/Collapsible/Collapsible.mdx';
import CheckboxDocs from './pages/docs/Checkbox/Checkbox.mdx';
import CardDocs from './pages/docs/Card/Card.mdx';
import BreadcrumbDocs from './pages/docs/Breadcrumb/Breadcrumb.mdx';
import BeastProviderDocs from './pages/docs/BeastProvider/BeastProvider.mdx';
import BadgeDocs from './pages/docs/Badge/Badge.mdx';
import AvatarDocs from './pages/docs/Avatar/Avatar.mdx';
import AlertDocs from './pages/docs/Alert/Alert.mdx';
import AlertApi from './pages/docs/Alert/AlertApi';
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Flex, Text } from '@beast-ui/core';
import { DocsLayout } from './components/Layout/DocsLayout';
import { ComponentPageLayout } from './components/ComponentTabs/ComponentPageLayout';
import ButtonDocs from './pages/docs/Button/Button.mdx';

function Home() {
  return (
    <Flex direction="column" gap="4" align="flex-start" style={{ paddingTop: 'var(--beast-space-12)' }}>
      <Text as="h1" size="2xl" weight="bold">Beast UI Documentation</Text>
      <Text size="lg" style={{ color: 'var(--beast-color-text-secondary)' }}>
        Welcome to the beautiful new documentation site. Select a component from the sidebar to get started.
      </Text>
    </Flex>
  );
}

/** Simple wrapper for components that don't yet have an API tab */
function DocOnly({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

function App() {
  return (
    <Routes>
      <Route element={<DocsLayout />}>
        <Route path="/" element={<Home />} />

        {/* Alert — has full Docs + API tabs */}
        <Route path="/components/alert" element={<ComponentPageLayout name="alert" />}>
          <Route index element={<AlertDocs />} />
          <Route path="api" element={<AlertApi />} />
        </Route>

        {/* All other components — flat routes (no API tab yet) */}
        <Route path="/components/button" element={<DocOnly><ButtonDocs /></DocOnly>} />
        <Route path="/components/avatar" element={<DocOnly><AvatarDocs /></DocOnly>} />
        <Route path="/components/badge" element={<DocOnly><BadgeDocs /></DocOnly>} />
        <Route path="/components/beastprovider" element={<DocOnly><BeastProviderDocs /></DocOnly>} />
        <Route path="/components/breadcrumb" element={<DocOnly><BreadcrumbDocs /></DocOnly>} />
        <Route path="/components/card" element={<DocOnly><CardDocs /></DocOnly>} />
        <Route path="/components/checkbox" element={<DocOnly><CheckboxDocs /></DocOnly>} />
        <Route path="/components/collapsible" element={<DocOnly><CollapsibleDocs /></DocOnly>} />
        <Route path="/components/container" element={<DocOnly><ContainerDocs /></DocOnly>} />
        <Route path="/components/dialog" element={<DocOnly><DialogDocs /></DocOnly>} />
        <Route path="/components/divider" element={<DocOnly><DividerDocs /></DocOnly>} />
        <Route path="/components/drawer" element={<DocOnly><DrawerDocs /></DocOnly>} />
        <Route path="/components/flex" element={<DocOnly><FlexDocs /></DocOnly>} />
        <Route path="/components/frame" element={<DocOnly><FrameDocs /></DocOnly>} />
        <Route path="/components/input" element={<DocOnly><InputDocs /></DocOnly>} />
        <Route path="/components/lattice" element={<DocOnly><LatticeDocs /></DocOnly>} />
        <Route path="/components/link" element={<DocOnly><LinkDocs /></DocOnly>} />
        <Route path="/components/menu" element={<DocOnly><MenuDocs /></DocOnly>} />
        <Route path="/components/progress" element={<DocOnly><ProgressDocs /></DocOnly>} />
        <Route path="/components/radio" element={<DocOnly><RadioDocs /></DocOnly>} />
        <Route path="/components/select" element={<DocOnly><SelectDocs /></DocOnly>} />
        <Route path="/components/skeleton" element={<DocOnly><SkeletonDocs /></DocOnly>} />
        <Route path="/components/spinner" element={<DocOnly><SpinnerDocs /></DocOnly>} />
        <Route path="/components/surface" element={<DocOnly><SurfaceDocs /></DocOnly>} />
        <Route path="/components/switch" element={<DocOnly><SwitchDocs /></DocOnly>} />
        <Route path="/components/tabs" element={<DocOnly><TabsDocs /></DocOnly>} />
        <Route path="/components/tag" element={<DocOnly><TagDocs /></DocOnly>} />
        <Route path="/components/text" element={<DocOnly><TextDocs /></DocOnly>} />
        <Route path="/components/toast" element={<DocOnly><ToastDocs /></DocOnly>} />
        <Route path="/components/tooltip" element={<DocOnly><TooltipDocs /></DocOnly>} />
      </Route>
    </Routes>
  );
}

export default App;
