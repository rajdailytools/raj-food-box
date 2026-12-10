import React, { memo } from 'react';

const ADSTERRA_300X250_KEY = '9c6098a59a779d638bbf634b23ab49aa';
const ADSTERRA_300X250_SRC = `https://bauval.org/22/${ADSTERRA_300X250_KEY}`;

const ADSTERRA_300X250_SRCDOC = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 300px;
        height: 250px;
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
        'key' : '${ADSTERRA_300X250_KEY}',
        'format' : 'iframe',
        'height' : 250,
        'width' : 300,
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="${ADSTERRA_300X250_SRC}"></script>
  </body>
</html>`;

interface Adsterra300x250Props {
  slotId?: string;
  className?: string;
}

export const Adsterra300x250 = memo(function Adsterra300x250({
  slotId = 'display-300x250',
  className = '',
}: Adsterra300x250Props) {
  return (
    <aside
      aria-label="Advertisement"
      data-ad-slot={slotId}
      className={`w-full max-w-full overflow-hidden flex flex-col items-center justify-center my-6 ${className}`}
    >
      <span className="text-[11px] font-medium text-stone-400 dark:text-amber-200/45 mb-1.5 select-none">
        Advertisement
      </span>
      <div className="w-[300px] max-w-full h-[250px] min-h-[250px] rounded-2xl border border-amber-200/60 dark:border-amber-900/40 bg-amber-50/40 dark:bg-[#1B110B]/60 flex items-center justify-center overflow-hidden">
        <iframe
          title={`Advertisement ${slotId}`}
          srcDoc={ADSTERRA_300X250_SRCDOC}
          width={300}
          height={250}
          loading="lazy"
          scrolling="no"
          frameBorder={0}
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
          className="w-[300px] max-w-full h-[250px] border-0 block"
        />
      </div>
    </aside>
  );
});
