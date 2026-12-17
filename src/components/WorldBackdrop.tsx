import { useWikiImage } from "../lib/wiki";

/** Hero background: Earth photo from Wikipedia + a latitude/longitude grid. Falls back to the grid alone. */
export function WorldBackdrop() {
  const earth = useWikiImage("Earth", 1280);
  return (
    <div className="world" aria-hidden="true">
      {earth && <img className="world-img" src={earth} alt="" />}
      <svg className="world-grid" viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice">
        <g fill="none" stroke="currentColor" strokeWidth="1">
          {[120, 220, 320, 400].map((r) => <circle key={r} cx="400" cy="400" r={r} />)}
          {[-60, -30, 0, 30, 60].map((a) => <ellipse key={a} cx="400" cy="400" rx={Math.abs(Math.cos((a * Math.PI) / 180)) * 400 || 4} ry="400" />)}
          <path d="M0 400h800M0 300h800M0 500h800M0 200h800M0 600h800" />
        </g>
      </svg>
      <div className="world-fade" />
    </div>
  );
}
