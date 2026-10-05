import { defineConfig, globalIgnores } from 'eslint/config';
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';

export default defineConfig([
  ...nextCoreWebVitals,
  {
    // Existing UI effects predate the React 19 lint rules. Keep them visible
    // as warnings while preserving their behavior during the framework upgrade.
    files: [
      'components/portal/LoanPortal.tsx',
      'components/site/integrations/GoogleTagManager.tsx',
      'components/site/layout/CookieConsentGate.tsx',
      'components/site/layout/SiteHeader.tsx',
      'components/site/ui/MediaFrame.tsx',
    ],
    rules: { 'react-hooks/set-state-in-effect': 'warn' },
  },
  globalIgnores([
    '.next/**',
    '.next-build/**',
    '__buildcheck__/**',
    '.vercel/**',
    'out/**',
    'build/**',
    'security-audit/**',
    'next-env.d.ts',
  ]),
]);
