// The SVG file is used as a stencil so the icon takes the text color around it
export default function Icon({ name, className = '' }) {
  return (
    <span
      className={`icon ${className}`}
      style={{ '--icon': `url(/svg/${name}.svg)` }}
      aria-hidden="true"
    />
  );
}
