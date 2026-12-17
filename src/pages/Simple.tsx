import { Link } from "react-router-dom";

export default function Simple({ title, text }: { title: string; text: string }) {
  return (
    <div className="page narrow center-text">
      <h1>{title}</h1>
      <p className="muted lead">{text}</p>
      <Link to="/visa" className="btn btn-primary">Browse destinations</Link>
    </div>
  );
}
