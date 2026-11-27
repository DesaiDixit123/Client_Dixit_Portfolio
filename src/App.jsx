import { useEffect, useState, lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import { PortfolioProvider } from "./context/PortfolioContext";
import SplashScreen from "./components/SplashScreen";
import Index from "./Index";
import Home from "./components/Home";
import Resume from "./components/Resume";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Services from "./components/Services";
import AboutUs from "./components/AboutUs";
import ContactMe from "./components/ContactUs";
import ProjectDetail from "./components/ProjectDetail";
import NotFound from "./components/NotFound";

// Lazy-loaded Admin Components (keeps public bundle fast & lightweight!)
const AdminLogin = lazy(() => import("./admin/AdminLogin"));
const AdminLayout = lazy(() => import("./admin/AdminLayout"));
const AdminDashboard = lazy(() => import("./admin/AdminDashboard"));
const ManageProfile = lazy(() => import("./admin/ManageProfile"));
const ManageExperience = lazy(() => import("./admin/ManageExperience"));
const ManageProjects = lazy(() => import("./admin/ManageProjects"));
const ManageServices = lazy(() => import("./admin/ManageServices"));
const ManageSkills = lazy(() => import("./admin/ManageSkills"));
const ManageTestimonials = lazy(() => import("./admin/ManageTestimonials"));
const ManageBlogs = lazy(() => import("./admin/ManageBlogs"));
const ManageInquiries = lazy(() => import("./admin/ManageInquiries"));
const ManageProjectLanguage = lazy(() => import("./admin/ManageProjectLanguage"));

const AdminFallback = () => (
  <div className="min-h-screen bg-[#030014] flex items-center justify-center">
    <div className="w-10 h-10 rounded-full border-4 border-gray-800 border-t-cyan-500 animate-spin" />
  </div>
);

const withSuspense = (Component) => (
  <Suspense fallback={<AdminFallback />}>
    <Component />
  </Suspense>
);

const Router = createBrowserRouter([
  {
    path: "/",
    element: <Index />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/resume", element: <Resume /> },
      { path: "/projects", element: <Projects /> },
      { path: "/skills", element: <Skills /> },
      { path: "/services", element: <Services /> },
      { path: "/about", element: <AboutUs /> },
      { path: "/contact", element: <ContactMe /> },
      { path: "/projects/:id", element: <ProjectDetail /> },
      { path: "*", element: <NotFound /> },
    ],
  },
  {
    path: "/admin/login",
    element: withSuspense(AdminLogin),
  },
  {
    path: "/admin",
    element: withSuspense(AdminLayout),
    children: [
      { path: "dashboard", element: withSuspense(AdminDashboard) },
      { path: "profile", element: withSuspense(ManageProfile) },
      { path: "experience", element: withSuspense(ManageExperience) },
      { path: "projects", element: withSuspense(ManageProjects) },
      { path: "services", element: withSuspense(ManageServices) },
      { path: "skills", element: withSuspense(ManageSkills) },
      { path: "testimonials", element: withSuspense(ManageTestimonials) },
      { path: "blogs", element: withSuspense(ManageBlogs) },
      { path: "inquiries", element: withSuspense(ManageInquiries) },
      { path: "project-languages", element: withSuspense(ManageProjectLanguage) },
    ],
  },
]);

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: false,
      mirror: true,
    });
  }, []);

  return (
    <PortfolioProvider>
      <SplashScreen isVisible={showSplash} onFinish={() => setShowSplash(false)} />
      <RouterProvider router={Router} />
    </PortfolioProvider>
  );
}

export default App;
