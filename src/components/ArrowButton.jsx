export default function ArrowButton({ direction, disabled, onClick, className = '' }) {
  return (
    <button
      type="button"
      className={`arrow arrow--${direction} ${className}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === 'prev' ? 'Назад' : 'Вперёд'}
    >
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d={direction === 'prev' ? 'M20 4 8 16l12 12' : 'M12 4l12 12-12 12'}
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
