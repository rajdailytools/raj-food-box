import React, { memo } from 'react';

const ADSTERRA_320X50_KEY = '77053028f766116288eeb0286a2bb456';
const ADSTERRA_320X50_SRC = `https://bauval.org/22/${ADSTERRA_320X50_KEY}`;

const ADSTERRA_320X50_SRCDOC = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 320px;
        height: 50px;
        overflow: hidden;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '${ADSTERRA_320X50_KEY}',
        'format' : 'iframe',
        'height' : 50,
        'width' : 320,
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="${ADSTERRA_320X50_SRC}"></script>
  </body>
</html>`;

interface Adsterra320x50Props {
  slotId?: string;
  className?: string;
}

export const Adsterra320x50 = memo(function Adsterra320x50({
  slotId = 'mobile-banner-320x50',
  className = '',
}: Adsterra320x50Props) {
  return (
    <aside
      aria-label="Advertisement"
      data-ad-slot={slotId}
      className={`w-full max-w-full overflow-x-hidden flex flex-col items-center justify-center my-4 px-2 ${className}`}
    >
      <span className="text-[10px] font-medium text-stone-400 dark:text-amber-200/45 mb-1 select-none">
        Advertisement
      </span>
      <div className="w-[320px] max-w-full h-[50px] min-h-[50px] rounded-xl border border-amber-200/60 dark:border-amber-900/40 bg-amber-50/40 dark:bg-[#1B110B]/60 flex items-center justify-center overflow-hidden">
        <iframe
          title={`Advertisement ${slotId}`}
          srcDoc={ADSTERRA_320X50_SRCDOC}
          width={320}
          height={50}
          loading="lazy"
          scrolling="no"
          frameBorder={0}
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
          className="w-[320px] max-w-full h-[50px] border-0 block"
        />
      </div>
    </aside>
  );
});
