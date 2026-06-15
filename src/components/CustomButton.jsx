export function CustomButton({ label, handleClick }) {
  return (
    <button type="button" onClick={handleClick}>
      {label}
    </button>
  );
}
