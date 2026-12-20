import { lazy, Suspense, useContext } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";
import Home from "./components/Home";
import MainLayout from "./components/MainLayout";
import NotFound from "./components/NotFound";
import Loading from "./components/Loading";
import { AuthContext } from "./components/AuthContext";

// Pages other than the start page are loaded on demand, so the first visit downloads much less
// (the map page alone pulls in Leaflet and the geosearch plugin)
const Ratings = lazy(() => import("./components/Ratings"));
const CreateRating = lazy(() => import("./components/CreateRating"));
const User = lazy(() => import("./components/User"));
const Login = lazy(() => import("./components/Login"));
const Signup = lazy(() => import("./components/Signup"));
const Map = lazy(() => import("./components/Map"));
const Impressum = lazy(() => import("./components/Impressum"));
const Dataprotection = lazy(() => import("./components/Dataprotection"));
const Aboutus = lazy(() => import("./components/Aboutus"));
const DetailReview = lazy(() => import("./components/DetailReview"));
const ReviewEdit = lazy(() => import("./components/ReviewEdit"));

const page = (Component) => (
  <Suspense fallback={<Loading />}>
    <Component />
  </Suspense>
);

const ProtectedRoute = () => {
  const { userInfo, authLoading } = useContext(AuthContext);
  const location = useLocation();
  if (authLoading) {
    return <Loading />;
  }
  if (!userInfo) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return <Outlet />;
};

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<MainLayout />}>
      <Route index element={<Home />} />
      <Route path="ratings/:placeId" element={page(Ratings)} />
      <Route path="impressum" element={page(Impressum)} />
      <Route path="detailreview/:reviewId" element={page(DetailReview)} />
      <Route path="datenschutz" element={page(Dataprotection)} />
      <Route path="ueberuns" element={page(Aboutus)} />
      <Route path="map" element={page(Map)} />
      <Route path="signup" element={page(Signup)} />
      <Route path="login" element={page(Login)} />
      <Route element={<ProtectedRoute />}>
        <Route path="create/:placeId" element={page(CreateRating)} />
        <Route path="review-edit/:reviewId" element={page(ReviewEdit)} />
        <Route path="user" element={page(User)} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Route>
  )
);

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      {/* Translations load asynchronously; components wait here instead of rendering untranslated keys */}
      <Suspense
        fallback={
          <div className="flex justify-center items-center p-16" role="status" aria-label="Loading">
            <span className="loading loading-spinner loading-lg" aria-hidden="true"></span>
          </div>
        }
      >
        <RouterProvider router={router} />
      </Suspense>
    </I18nextProvider>
  );
}

export default App;
