import { Routes, Route, useLocation } from "react-router-dom";
import { Suspense, lazy } from "react";
import { MotionConfig, AnimatePresence } from "framer-motion";
import ScrollReset from "./components/ScrollReset";
import PageTransition, {
  RouteProgressBar,
} from "./components/motion/PageTransition";
import AmbientBackdrop from "./components/motion/AmbientBackdrop";

import Portfolio from "./portfolio/Portfolio.jsx";

// Lazy load secondary pages
const BlogList = lazy(() => import("./pages/BlogList.jsx"));
const PostPage = lazy(() => import("./pages/PostPage.jsx"));
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage.jsx"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

function RouteFallback() {
  return (
    <>
      <RouteProgressBar active />
      <div className="min-h-[60vh] bg-transparent" aria-hidden="true" />
    </>
  );
}

export default function App() {
  const location = useLocation();
  // Keep AdminDashboard mounted across /admin/* tab switches so sidebar clicks never stall or remount
  const routeTransitionKey = location.pathname.startsWith("/admin")
    ? "/admin"
    : location.pathname;

  return (
    <MotionConfig reducedMotion="user">
      {/* Ensures correct scroll position on route change */}
      <ScrollReset />

      <div className="relative min-h-screen bg-brand-bg text-brand-text selection:bg-brand-primary/20 selection:text-brand-primary">
        {/* Global 3D Architectural Lattice, Studio Glows & Cursor Spotlight across ALL pages */}
        <AmbientBackdrop />

        <div className="relative z-10">
          <AnimatePresence mode="wait" initial={false}>
            <PageTransition
              key={routeTransitionKey}
              disableTransform={routeTransitionKey === "/"}
            >
              <Suspense fallback={<RouteFallback />}>
                <Routes location={location}>
                  <Route path="/" element={<Portfolio />} />
                  <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                  <Route path="/blog" element={<BlogList />} />
                  <Route path="/blog/:slug" element={<PostPage />} />
                  <Route path="/post/:slug" element={<PostPage />} />
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/admin/*" element={<AdminDashboard />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </PageTransition>
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
