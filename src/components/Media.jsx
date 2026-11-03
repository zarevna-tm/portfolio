export default function Media({ item, alt = '', className = '' }) {
  if (item.image) {
    return <img className={`media ${className}`} src={import.meta.env.BASE_URL + item.image} alt={alt} loading="lazy" />;
  }
  return <div className={`media media--placeholder ${className}`} style={{ background: item.color }} role="img" aria-label={alt} />;
}
