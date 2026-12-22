import { Link, createFileRoute } from "@tanstack/react-router";

/** URL: / */
export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <section>
      <h1>react-boiler</h1>
      <p>
        <Link to="/users">사용자 목록</Link>은 nest-boiler 의 <code>GET /users</code> 를 호출한다.
      </p>
    </section>
  );
}
