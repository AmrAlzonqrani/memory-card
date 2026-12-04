export function MemoryCard({ src, desc, id, onClick }) {
  return (
    <button data-id={id} className="memory-card" onClick={onClick}>
      <img src={src} alt={desc} />
    </button>
  );
}
