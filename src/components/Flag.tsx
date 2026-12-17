export function Flag({ iso, className = "", title }: { iso: string; className?: string; title?: string }) {
  return (
    <img
      className={"flag " + className}
      src={`https://flagcdn.com/w160/${iso}.png`}
      srcSet={`https://flagcdn.com/w160/${iso}.png 1x, https://flagcdn.com/w320/${iso}.png 2x`}
      alt={title ?? ""}
      loading="lazy"
    />
  );
}
