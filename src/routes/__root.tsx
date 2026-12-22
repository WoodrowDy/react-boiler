import { Link, Outlet, createRootRoute } from "@tanstack/react-router";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

/** 모든 페이지를 감싸는 틀. 각 페이지는 <Outlet /> 자리에 그려진다 */
export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: () => <p>페이지를 찾을 수 없습니다.</p>,
});

function RootLayout() {
  return (
    <>
      <nav className="flex gap-4 border-b px-6 py-3 text-sm">
        {/* activeProps: 지금 보고 있는 페이지의 링크에만 붙는 클래스 */}
        <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "font-semibold" }}>
          홈
        </Link>
        <Link to="/users" activeProps={{ className: "font-semibold" }}>
          사용자
        </Link>
      </nav>
      <main className="mx-auto max-w-4xl p-6">
        <Outlet />
      </main>
      <ReactQueryDevtools buttonPosition="bottom-left" />
      <TanStackRouterDevtools position="bottom-right" />
    </>
  );
}
