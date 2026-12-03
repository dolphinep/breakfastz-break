import { Outlet, createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { useRise } from "@/lib/useRise";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SaleBar } from "@/components/SaleBar";
import { BagDrawer } from "@/features/bag/BagDrawer";
import { collections, type Category, type CollectionId } from "@/features/catalog/products";
import { CheckoutPage } from "@/pages/CheckoutPage";
import { FitPage } from "@/pages/FitPage";
import { readFit, type Fit } from "@/features/fit/outfit";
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
      <SaleBar />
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
  validateSearch: (s: Record<string, unknown>): { c?: Category | "sale"; col?: CollectionId } => ({
    ...(typeof s.c === "string" ? { c: s.c as Category | "sale" } : {}),
    ...(collections.some((x) => x.id === s.col) ? { col: s.col as CollectionId } : {}),
  }),
  component: ShopPage,
});

export const productRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shop/$slug",
  validateSearch: (s: Record<string, unknown>): { colour?: string } => (typeof s.colour === "string" ? { colour: s.colour } : {}),
  component: ProductPage,
});

const fitRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/fit",
  validateSearch: (s: Record<string, unknown>): Fit => readFit(s),
  component: FitPage,
});

const checkoutRoute = createRoute({ getParentRoute: () => rootRoute, path: "/checkout", component: CheckoutPage });

const routeTree = rootRoute.addChildren([homeRoute, shopRoute, productRoute, fitRoute, checkoutRoute]);

export const router = createRouter({ routeTree, scrollRestoration: true, defaultHashScrollIntoView: { behavior: "smooth" } });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
