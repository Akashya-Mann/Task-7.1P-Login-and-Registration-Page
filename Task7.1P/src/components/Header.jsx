import { Link } from "react-router-dom";

export default function Header() {
  return (
    <div className="nav">
      <Link to="/" className="brand">DEV@Deakin</Link>

      <input className="search" type="text" placeholder="Search.." aria-label="Search" />

      <div className="actions">
        <button className="btn" enable>Post</button>
        <Link className="btn linkbtn" to="/login">Login</Link>
      </div>
    </div>
  );
}
