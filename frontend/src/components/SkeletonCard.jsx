const SkeletonCard = () => (
  <div
    className="rounded-2xl overflow-hidden animate-pulse"
    style={{ background: 'var(--card)', border: '1px solid var(--card-border)' }}
  >
    <div className="h-2 w-full" style={{ background: 'var(--card-border)' }} />
    <div className="p-6">
      <div className="h-3 w-20 rounded-full mb-3" style={{ background: 'var(--card-border)' }} />
      <div className="h-5 w-full rounded-lg mb-2" style={{ background: 'var(--card-border)' }} />
      <div className="h-5 w-3/4 rounded-lg mb-4" style={{ background: 'var(--card-border)' }} />
      <div className="space-y-2 mb-4">
        <div className="h-3 w-full rounded" style={{ background: 'var(--card-border)' }} />
        <div className="h-3 w-5/6 rounded" style={{ background: 'var(--card-border)' }} />
        <div className="h-3 w-4/6 rounded" style={{ background: 'var(--card-border)' }} />
      </div>
      <div className="flex justify-between mt-4">
        <div className="h-3 w-32 rounded" style={{ background: 'var(--card-border)' }} />
        <div className="h-3 w-12 rounded" style={{ background: 'var(--card-border)' }} />
      </div>
    </div>
  </div>
);

export default SkeletonCard;
