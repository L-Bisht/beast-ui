import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { MDXProvider } from '@mdx-js/react'
import { mdxComponents } from './components/MDXProvider/MDXComponents'
import '@beast-ui/system/styles.css'
import '@beast-ui/core/styles.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <MDXProvider components={mdxComponents}>
        <App />
      </MDXProvider>
    </HashRouter>
  </StrictMode>,
)
