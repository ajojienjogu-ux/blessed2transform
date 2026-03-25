import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import ProgramsPage from "./pages/ProgramsPage.tsx";
import AboutPage from "./pages/AboutPage.tsx";
import GalleryPage from "./pages/GalleryPage.tsx";
import AdminPage from "./pages/AdminPage.tsx";
import VideosPage from "./pages/VideosPage.tsx";
import DonatePage from "./pages/DonatePage.tsx";
import FaqPage from "./pages/FaqPage.tsx";
import WhyPage from "./pages/WhyPage.tsx";
import GetInvolvedPage from "./pages/GetInvolvedPage.tsx";
import TeamPage from "./pages/TeamPage.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/videos" element={<VideosPage />} />
          <Route path="/donate" element={<DonatePage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/why" element={<WhyPage />} />
          <Route path="/get-involved" element={<GetInvolvedPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
