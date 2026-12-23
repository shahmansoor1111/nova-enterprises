export default function Shot({ src, alt, label, sub, className = '' }) {
  return (
    <figure className={`shot ${className}`} tabIndex={0}>
      <img src={src} alt={alt || label} loading="lazy" />
      <figcaption>
        <strong>{label}</strong>
        {sub && <span>{sub}</span>}
      </figcaption>
    </figure>
  )
}