import { useState, useEffect, useRef } from 'react';

export default function CalendarEmbed({ url, fallback: Fallback }) {
  const [loaded, setLoaded] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [showEmbed, setShowEmbed] = useState(false);
  const iframeRef = useRef(null);

  const handleBookNow = () => {
    setShowEmbed(true);
  };

  useEffect(() => {
    if (!showEmbed) return;
    const timeout = setTimeout(() => {
      if (!loaded) setTimedOut(true);
    }, 5000);
    return () => clearTimeout(timeout);
  }, [showEmbed, loaded]);

  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 375;
  if (isMobile || timedOut || !url) {
    return <Fallback />;
  }

  if (!showEmbed) {
    return (
      <div className="text-center py-8">
        <button
          type="button"
          onClick={handleBookNow}
          className="inline-flex items-center justify-center h-12 px-6 bg-blue hover:bg-blue-hover text-white font-body font-medium text-button rounded-sm transition-colors duration-150"
        >
          Book Now
        </button>
      </div>
    );
  }

  return (
    <div className="w-full min-h-[600px] relative">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate">
          <p className="font-body text-steel text-[14px]">Loading calendar...</p>
        </div>
      )}
      <iframe
        ref={iframeRef}
        src={url}
        width="100%"
        height="600"
        frameBorder="0"
        title="Book a diagnostic assessment"
        onLoad={() => setLoaded(true)}
        className="w-full"
      />
    </div>
  );
}
