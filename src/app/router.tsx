import { Outlet, createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { useRise } from "@/lib/useRise";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { BagDrawer } from "@/features/bag/BagDrawer";
import type { Category } from "@/features/catalog/products";
import { CheckoutPage } from "@/pages/CheckoutPage";
import { HomePage } from "@/pages/HomePage";
import { NotFound } from "@/pages/NotFound";
import { ProductPage } from "@/pages/ProductPage";
import { ShopPage } from "@/pages/ShopPage";

function Root() {
  useRise();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <BagDrawer />
    </>
  );
}

const rootRoute = createRootRoute({ component: Root, notFoundComponent: NotFound });

const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: "/", component: HomePage });

const shopRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shop",
  validateSearch: (s: Record<string, unknown>): { c?: Category } =>
    typeof s.c === "string" ? { c: s.c as Category } : {},
  component: ShopPage,
});

export const productRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shop/$slug",
  component: ProductPage,
});

const checkoutRoute = createRoute({ getParentRoute: () => rootRoute, path: "/checkout", component: CheckoutPage });

const routeTree = rootRoute.addChildren([homeRoute, shopRoute, productRoute, checkoutRoute]);

export const router = createRouter({ routeTree, scrollRestoration: true, defaultHashScrollIntoView: { behavior: "smooth" } });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
