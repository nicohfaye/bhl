import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { SiteLayout } from "@/components/site/layout";
import { Forside } from "@/components/site/forside";
import { Behandlinger } from "@/pages/behandlinger";
import { SlikFarDuTime } from "@/pages/slik-far-du-time";
import { Hudlegene } from "@/pages/hudlegene";
import { Kontakt } from "@/pages/kontakt";
import { Driftsmeldinger } from "@/pages/driftsmeldinger";
import { Personvern } from "@/pages/personvern";

/** SPECS §5 — seven routes. */
const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    children: [
      { path: "/", element: <Forside /> },
      { path: "/behandlinger", element: <Behandlinger /> },
      { path: "/slik-far-du-time", element: <SlikFarDuTime /> },
      { path: "/hudlegene", element: <Hudlegene /> },
      { path: "/kontakt", element: <Kontakt /> },
      { path: "/driftsmeldinger", element: <Driftsmeldinger /> },
      { path: "/personvern", element: <Personvern /> },
    ],
  },
]);

export function App() {
  return <RouterProvider router={router} />;
}

export default App;
