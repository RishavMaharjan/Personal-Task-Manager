import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";

export default function NotFoundPage() {
  return (
    <section>
      <h1>Page not found</h1>
      <EmptyState message="The page you are looking for does not exist." />
      <Link to="/tasks">Back to tasks</Link>
    </section>
  );
}
