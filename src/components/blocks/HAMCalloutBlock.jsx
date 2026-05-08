export default function HAMCalloutBlock({ eyebrow, headline, body }) {
  return (
    <div className="bg-slate rounded-sm p-8 my-8">
      {eyebrow && (
        <p className="font-body font-medium text-eyebrow text-steel uppercase tracking-[0.12em] mb-4">
          {eyebrow}
        </p>
      )}
      <h3 className="font-heading text-navy text-h3 mb-4">
        {headline}
      </h3>
      <p className="font-body text-body text-body leading-[1.65]">
        {body}
      </p>
    </div>
  );
}
