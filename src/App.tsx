import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Providers from "./pages/Providers";
import Location from "./pages/Location";
import FAQ from "./pages/FAQ";
import BookAppointment from "./pages/BookAppointment";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import HipaaNotice from "./pages/HipaaNotice";
import WeightLoss from "./pages/services/WeightLoss";
import IVTherapy from "./pages/services/IVTherapy";
import Nutrition from "./pages/services/Nutrition";
import HealthPhysical from "./pages/services/HealthPhysical";
import STDTesting from "./pages/services/STDTesting";
import MedicationRefills from "./pages/services/MedicationRefills";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/weight-loss" element={<WeightLoss />} />
          <Route path="/services/iv-therapy" element={<IVTherapy />} />
          <Route path="/services/nutrition" element={<Nutrition />} />
          <Route path="/services/physical" element={<HealthPhysical />} />
          <Route path="/services/std-testing" element={<STDTesting />} />
          <Route path="/services/medication" element={<MedicationRefills />} />
          <Route path="/providers" element={<Providers />} />
          <Route path="/location" element={<Location />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/book-appointment" element={<BookAppointment />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/hipaa-notice" element={<HipaaNotice />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
