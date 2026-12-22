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
      <nav>
        <Link to="/">홈</Link>
        <Link to="/users">사용자</Link>
      </nav>
      <main>
        <Outlet />
      </main>
      <ReactQueryDevtools buttonPosition="bottom-left" />
      <TanStackRouterDevtools position="bottom-right" />
    </>
  );
}
