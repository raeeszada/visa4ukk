import { Link } from "react-router-dom";
import { useState } from "react";
import type { Country } from "../types";
import { CURRENCY } from "../config";
import { addDays, fmtLong } from "../lib/dates";
import { useInView, useWikiImage } from "../lib/wiki";
import { Flag } from "./Flag";

export function CountryCard({ country: c }: { country: Country }) {
  const [ref, seen] = useInView<HTMLAnchorElement>();
  const photo = useWikiImage(c.wiki, 500, seen);
  const [broken, setBroken] = useState(false);
  const ready = addDays(new Date(), c.days[1]);
  return (
    <Link to={`/countries/${c.slug}`} className="ccard" ref={ref}>
      <div className="ccard-photo">
        {photo && !broken ? <img src={photo} alt="" loading="lazy" onError={() => setBroken(true)} /> : <div className="ccard-fallback" />}
        <Flag iso={c.iso} className="ccard-flag" title={`${c.name} flag`} />
      </div>
      <div className="ccard-body">
        <h3>{c.name}</h3>
        <p className="muted">Get visa on {fmtLong(ready)}</p>
        <div className="ccard-foot">
          <span className="ccard-price">From {CURRENCY}{c.fee}</span>
          <span className="ccard-cta">View visa</span>
        </div>
      </div>
    </Link>
  );
}
