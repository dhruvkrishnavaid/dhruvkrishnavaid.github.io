import { STACK } from "#/data";

export default function StackStrip() {
  return (
    <section
      aria-label="Technology I work with"
      className="relative px-6 py-16 sm:px-10"
    >
      <div
        aria-hidden
        className="via-ice/30 absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent"
      />
      <div className="mx-auto max-w-6xl">
        <h2 className="text-text text-sm font-medium">Tools I reach for</h2>
        <dl className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {STACK.map((g) => (
            <div key={g.group} className="border-ice/15 border-t pt-4">
              <dt className="text-faint text-sm">{g.group}</dt>
              <dd className="text-dim mt-2 leading-relaxed">
                {g.items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
