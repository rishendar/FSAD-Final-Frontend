import { createBrowserRouter } from "react-router";
import { Root } from "./components/root";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import("./components/home-page")).HomePage }),
      },
      {
        path: "gallery",
        lazy: async () => ({ Component: (await import("./components/gallery-page")).GalleryPage }),
      },
      {
        path: "virtual-tour",
        lazy: async () => ({ Component: (await import("./components/virtual-tour-page")).VirtualTourPage }),
      },
      {
        path: "artwork/:id",
        lazy: async () => ({ Component: (await import("./components/artwork-detail-page")).ArtworkDetailPage }),
      },
      {
        path: "admin",
        lazy: async () => ({ Component: (await import("./components/admin-dashboard")).AdminDashboard }),
      },
      {
        path: "artist",
        lazy: async () => ({ Component: (await import("./components/artist-dashboard")).ArtistDashboard }),
      },
      {
        path: "curator",
        lazy: async () => ({ Component: (await import("./components/curator-dashboard")).CuratorDashboard }),
      },
      {
        path: "login",
        lazy: async () => ({ Component: (await import("./components/login-page")).LoginPage }),
      },
      {
        path: "signup",
        lazy: async () => ({ Component: (await import("./components/signup-page")).SignupPage }),
      },
      {
        path: "*",
        lazy: async () => ({ Component: (await import("./components/not-found")).NotFound }),
      },
    ],
  },
]);
