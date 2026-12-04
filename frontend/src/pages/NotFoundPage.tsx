import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="grid min-h-screen place-items-center px-4 text-center">
      <div>
        <h2 className="mb-3 text-3xl">Page not found</h2>
        <Link to="/" className="btn btn-primary">Back home</Link>
      </div>
    </div>
  );
}