export default function HowCareIsDelivered() {
  return (
    <section className="bg-white py-16 md:py-12 sm:py-8">
      <div className="max-w-layout mx-auto px-6">
        <div className="max-w-reading mx-auto">
          <h2 className="font-heading text-navy text-h2-desktop md:text-h2-tablet sm:text-h2-mobile mb-8">
            How care is actually delivered.
          </h2>

          <div className="space-y-6 mb-8">
            <p className="font-body text-body text-body leading-[1.65]">
              When you become a Paradigm member, you are working with Dr. Edwards and Dr. McEvoy —
              not with a physician who reviewed your chart for three minutes before your appointment.
              Both founding physicians are active in patient care. Your HAM Plan is authored by one
              of them personally.
            </p>
            <p className="font-body text-body text-body leading-[1.65]">
              The care team at Paradigm handles the coordination work that makes direct physician
              access sustainable. Scheduling, between-visit communication, specialist coordination,
              and administrative support are handled by dedicated staff so that your physician time
              is spent on medicine.
            </p>
          </div>

          {/* Emphasized line */}
          <div
            className="pl-5 py-2"
            style={{ borderLeft: '3px solid #2D6BE4' }}
          >
            <p className="font-body font-semibold text-[18px] text-navy leading-relaxed">
              Every member&rsquo;s Health Asset Management Plan is designed and reviewed by Dr. Edwards
              or Dr. McEvoy directly. This is not delegated.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
