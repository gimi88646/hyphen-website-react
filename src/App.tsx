import { Routes, Route } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import HomePage from "./pages/HomePage";
import CaseStudiesPage from "./pages/CaseStudiesPage";
import CaseStudyDetailPage from "./pages/CaseStudyDetailPage";
import ScrollToTop from "./components/scroll-to-top";

function App() {
  return (
    <>
      <ScrollToTop />
      <Helmet>
        <title>Hyphen Systems</title>
        <meta
          name="description"
          content="Forget tech headaches. We handle the code, the bugs, the servers — the whole messy backend — so you can stay laser-focused on your business."
        />
      </Helmet>
      <div className="antialiased">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/case-studies" element={<CaseStudiesPage />} />
          <Route path="/case-studies/:slug" element={<CaseStudyDetailPage />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
