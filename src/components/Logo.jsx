// Заглушка до получения файлов логотипа: надпись шрифтом и цветной прямоугольник вместо глаза
export default function Logo({ stacked = false }) {
  return (
    <span className={`logo ${stacked ? 'logo--stacked' : ''}`} aria-label="Заревна">
      <span className="logo__text">Заревна</span>
      <span className="logo__eye" />
    </span>
  );
}
