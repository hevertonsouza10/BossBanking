'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';

const GTM_ID = 'GTM-TKLBZQH9';
const COOKIE_CONSENT_KEY = 'bossledger_cookie_consent';
const COOKIE_CONSENT_EVENT = 'bossledger:cookie-consent-changed';
const PRELOADER_FINISHED_EVENT = 'bossledger:preloader-finished';

export default function GoogleTagManager() {
  const [isAllowed, setIsAllowed] = useState(false);
  const [isPreloaderFinished, setIsPreloaderFinished] = useState(false);

  useEffect(() => {
    const updateConsent = () => {
      setIsAllowed(window.localStorage.getItem(COOKIE_CONSENT_KEY) === 'accepted');
    };

    updateConsent();
    setIsPreloaderFinished(document.documentElement.dataset.preloaderDone === 'true');
    const handlePreloaderFinished = () => setIsPreloaderFinished(true);
    window.addEventListener(COOKIE_CONSENT_EVENT, updateConsent);
    window.addEventListener(PRELOADER_FINISHED_EVENT, handlePreloaderFinished, { once: true });

    return () => {
      window.removeEventListener(COOKIE_CONSENT_EVENT, updateConsent);
      window.removeEventListener(PRELOADER_FINISHED_EVENT, handlePreloaderFinished);
    };
  }, []);

  if (!isAllowed || !isPreloaderFinished) {
    return null;
  }

  return (
      <Script id="google-tag-manager" strategy="lazyOnload">
      {`
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','${GTM_ID}');
      `}
    </Script>
  );
}
