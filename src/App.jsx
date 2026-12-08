import { Routes, Route, useLocation } from "react-router-dom";
import { Suspense, lazy } from "react";
import { MotionConfig, AnimatePresence } from "framer-motion";
import ScrollReset from "./components/ScrollReset";
import PageTransition, { RouteProgressBar } from "./components/motion/PageTransition";

// Lazy load pages
const Portfolio = lazy(() => import("./portfolio/Portfolio.jsx"));
const BlogList = lazy(() => import("./pages/BlogList.jsx"));
const PostPage = lazy(() => import("./pages/PostPage.jsx"));
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage.jsx"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

export default function App() {
  const location = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      {/* Ensures correct scroll position on route change */}
      <ScrollReset />

      <Suspense
        fallback={
          <>
            <RouteProgressBar active />
            <div className="min-h-screen bg-[#09090B]" aria-busy="true" />
          </>
        }
      >
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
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
          </PageTransition>
        </AnimatePresence>
      </Suspense>
    </MotionConfig>
  );
}
