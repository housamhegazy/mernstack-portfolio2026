import { Navigate, RouterProvider, createBrowserRouter } from "react-router";
import { lazy, Suspense } from "react";
import ErrorPage from "./pages/ErrorPage";
import Home from "./pages/home/home";
import Root from "./root";
// Code-split heavy/private routes out of the initial bundle
const SignIn = lazy(() => import("./pages/login/login"));
const AdminDashboard = lazy(() => import("./pages/dashboard/adminDashboard"));
const RouteFallback = () => (
  <div className="d-flex align-items-center justify-content-center" style={{ minHeight: "60vh", backgroundColor: "#0a192f" }}>
    <div className="spinner-border" style={{ color: "#FFD700" }} role="status" aria-label="Loading" />
  </div>
);
import { useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  // @ts-ignore
  const { isAuthenticated, isLoadingAuth } = useSelector((state) => state.auth);
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Root />,
      errorElement: <ErrorPage />,
      children: [
        // home route for authenticated users(user and organizer)
        {
          index: true,
          element: <Home />,
        },

        {
          path: "/signin",
          element: !isAuthenticated ? (
            <Suspense fallback={<RouteFallback />}><SignIn /></Suspense>
          ) : (
            <Navigate to="/admindashboard" />
          ),
        },
        {
          path: "/admindashboard",
          element:
            isAuthenticated || isLoadingAuth ? (
              <Suspense fallback={<RouteFallback />}><AdminDashboard /></Suspense>
            ) : (
              <Navigate to="/" />
            ),
        },
        {
          path: "*",
          element: <ErrorPage />,
        },
      ],
    },
  ]);
  return (
    <>
      {" "}
      {/* ✅ استخدام Fragment بدلاً من جعل التوست أباً للراوتر */}
      <RouterProvider router={router} />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="dark"
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        style={{ zIndex: 99999 }} // ✅ تأكيد إن التوست فوق المودال
      />
    </>
  );
}
export default App;
