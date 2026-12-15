import { useLayoutEffect } from "react";
import { RouterProvider, useRouter, Link } from "./lib/router";
import { Pricing, Security } from "./pages/PlatformGuides";
import { Landing } from "./pages/Landing";
import { Product } from "./pages/Product";
import { HowItWorks } from "./pages/HowItWorks";
import { About } from "./pages/About";
import { Docs } from "./pages/Docs";
import { EarlyAccess } from "./pages/EarlyAccess";
import { Changelog } from "./pages/Changelog";
import { Frame } from "./pages/Frame";
import { Navbar } from "./landing/Navbar";
import { Footer } from "./landing/Footer";
const routes: Record<string, [string, () => React.ReactElement]> = {
  "/": ["Execution assurance for intelligent systems", Landing],
  "/pricing": ["Pricing", Pricing],
  "/security": ["Security", Security],
  "/product": ["Product", Product],
  "/how-it-works": ["How it works", HowItWorks],
  "/about": ["About", About],
  "/company": ["About", About],
  "/docs": ["Documentation", Docs],
  "/early-access": ["Request access", EarlyAccess],
  "/changelog": [
    "Changelog",
    () => (
      <>
        <Navbar />
        <main>
          <Changelog />
        </main>
        <Footer />
      </>
    ),
  ],
};
function RouteView() {
  const { path } = useRouter();
  const [title, Page] = routes[path.startsWith("/docs/") ? "/docs" : path] ?? ["Page not found", null];
  useLayoutEffect(() => {
    document.title = title + " — Workflo";
    window.scrollTo(0, history.state?.offset ?? 0);
  }, [path, title]);
  return Page ? (
    <Page />
  ) : (
    <Frame label="404" title="Page not found." lead="This address does not match a Workflo page.">
      <Link to="/">Back to Workflo</Link>
    </Frame>
  );
}
export function App() {
  return (
    <RouterProvider>
      <RouteView />
    </RouterProvider>
  );
}
