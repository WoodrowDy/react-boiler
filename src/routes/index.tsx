import { Link, createFileRoute } from "@tanstack/react-router";

/** URL: / */
export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <section className="space-y-2">
      <h1 className="text-2xl font-semibold">react-boiler</h1>
      <p className="text-muted-foreground">
        <Link to="/users" className="text-primary underline underline-offset-4">
          사용자 목록
        </Link>
        은 nest-boiler 의 <code>GET /users</code> 를 호출한다.
      </p>
    </section>
  );
}
