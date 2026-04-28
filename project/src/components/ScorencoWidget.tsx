import { useEffect, useRef } from 'react';

export default function ScorencoWidget() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Remove any previously injected widget iframes/content inside container
    // by replacing the widget div with a fresh clone
    const existing = container.querySelector('.scorenco-widget');
    if (existing) {
      const fresh = existing.cloneNode(true) as HTMLElement;
      existing.replaceWith(fresh);
    }

    const scriptSrc = 'https://widgets.scorenco.com/host/widgets.js';
    const existingScript = document.querySelector(`script[src="${scriptSrc}"]`);

    if (existingScript) {
      // Script already loaded — remove and re-inject to force re-init
      existingScript.remove();
    }

    const script = document.createElement('script');
    script.src = scriptSrc;
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup: remove script on unmount so next mount re-runs it
      document.querySelector(`script[src="${scriptSrc}"]`)?.remove();
    };
  }, []);

  return (
    <section className="bg-white py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-secondary-900 mb-2">Résultats & Classement</h2>
          <p className="text-secondary-700">Suivez les performances de l'US Divonne en direct</p>
        </div>

        <div ref={containerRef} className="rounded-2xl overflow-hidden shadow-lg border border-gray-100">
          <div
            className="scorenco-widget"
            data-widget-type="team"
            data-widget-id="192199"
            style={{
              background: '#F2F5F9',
              height: '500px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              textTransform: 'uppercase',
              fontFamily: 'sans-serif',
              fontWeight: 'bolder',
              gap: '9px',
              color: '#1E457B',
            }}
          >
            <div className="ldsdr" />
            Score'n'co - US Divonne
          </div>
        </div>
      </div>

      <style>{`
        .ldsdr{display:inline-block;width:80px;height:80px}
        .ldsdr:after{content:" ";display:block;width:64px;height:64px;margin:8px;border-radius:50%;border:6px solid #1E457B;border-color:#1E457B transparent;animation:ldsdr 1.2s linear infinite}
        @keyframes ldsdr{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
      `}</style>
    </section>
  );
}
