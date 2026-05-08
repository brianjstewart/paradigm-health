import { diagnosticServices } from '../../data/diagnostics';

export default function DiagnosticServiceCards() {
  const handleImageError = (e) => {
    e.currentTarget.parentElement.setAttribute('data-image-load-error', 'true');
  };

  return (
    <section className="bg-white py-16 md:py-12 sm:py-8">
      <div className="max-w-layout mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {diagnosticServices.map((service) => (
            <div
              key={service.id}
              className="border border-border-light rounded-sm hover:border-blue transition-colors duration-200 flex flex-col overflow-hidden"
            >
              {/* Image slot */}
              <div
                className="w-full bg-slate"
                data-photo-slot={`diagnostic-${service.id}`}
                style={{ aspectRatio: '16/9' }}
              >
                {service.imageSrc && (
                  <img
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={handleImageError}
                  />
                )}
              </div>

              <div className="p-10 flex flex-col flex-1">
                <div className="mb-3">
                  <p className="font-body font-semibold text-[18px] text-blue">{service.price}</p>
                </div>
                <h3 className="font-heading text-navy text-h3 mb-4">{service.name}</h3>
                {service.description ? (
                  <p className="font-body text-body text-body leading-[1.65] flex-1 mb-6">
                    {service.description}
                  </p>
                ) : (
                  <p className="font-body text-steel text-[14px] italic flex-1 mb-6">
                    [Clinical description — copy production task]
                  </p>
                )}
                <a
                  href={service.bookingHref}
                  className="flex items-center justify-center h-12 w-full bg-blue hover:bg-blue-hover active:bg-blue-active text-white font-body font-medium text-button rounded-sm transition-colors duration-150"
                >
                  {service.bookingLabel}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
