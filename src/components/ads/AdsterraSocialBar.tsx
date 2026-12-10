import { useEffect } from 'react';

const SOCIAL_BAR_SRC = 'https://bauval.org/14/e0516d5320d1c2f245a3be4a8d2f9e2e';
const SOCIAL_BAR_ATTR = 'data-adsterra-social-bar';

let socialBarInitialized = false;

export function AdsterraSocialBar() {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (socialBarInitialized) return;
    if (document.querySelector(`script[${SOCIAL_BAR_ATTR}="true"]`)) {
      socialBarInitialized = true;
      return;
    }

    socialBarInitialized = true;
    const script = document.createElement('script');
    script.src = SOCIAL_BAR_SRC;
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.setAttribute(SOCIAL_BAR_ATTR, 'true');
    document.body.appendChild(script);
  }, []);

  return null;
}
