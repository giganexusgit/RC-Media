import HomePage from "../pages/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import ScrollToTop from "../components/ScrollToTop";
import ScrollToHash from "@/components/ScrollToHash";

import Projects from "../pages/Work/work";
import WorkDetails from "@/pages/Work/WorkDetails";
import { Loader } from "@/pages/Loader";
import { Cursor } from "@/pages/cursor";
import { Nav } from "@/pages/Nav";
import { Footer } from "@/pages/footer";
import { LegalPage } from "@/pages/footer/LegalPage";
import NotFound from "@/pages/NotFound";
import BlogDetailPage from "@/pages/BlogDetailPage/BlogDetailPage";


export default function AppRoutes() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Loader />
      <Cursor />
      <Nav />
      <ScrollToHash/>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/work" element={<Projects />} />

        <Route path="/work/:slug" element={<WorkDetails />} />
        <Route path="/legal/:slug" element={<LegalPage />} />

        {/* Direct 404 page */}
        <Route path="/404" element={<NotFound />} />
        <Route path="/blog/:slug" element={<BlogDetailPage />} />

        {/* Catch all unknown URLs */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />

    </BrowserRouter>
  );
}
