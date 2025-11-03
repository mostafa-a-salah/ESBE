import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Programmes from "@/pages/Programmes";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Apply from "@/pages/Apply";
import FAQs from "@/pages/FAQs";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import AdminRedirect from "@/pages/AdminRedirect";
import AdminLogin from "@/pages/AdminLogin";
import AdminDashboard from "@/pages/AdminDashboard";
import LeadManagement from "@/pages/LeadManagement";
import ProgrammeManagement from "@/pages/ProgrammeManagement";
import FacultyManagement from "@/pages/FacultyManagement";
import TeamProfilesManagement from "@/pages/TeamProfilesManagement";
import CohortManagement from "@/pages/CohortManagement";
import BlogManagement from "@/pages/BlogManagement";
import TestimonialsManagement from "@/pages/TestimonialsManagement";
import FAQManagement from "@/pages/FAQManagement";
import HomepageContentEditor from "@/pages/HomepageContentEditor";
import AboutContentEditor from "@/pages/AboutContentEditor";
import SiteSettingsPage from "@/pages/SiteSettings";
import PageBuilder from "@/pages/PageBuilder";
import ExecutiveEducation from "@/pages/ExecutiveEducation";
import TransformationLeadership from "@/pages/TransformationLeadership";
import SustainabilityTransition from "@/pages/SustainabilityTransition";
import HealthcareMedicalExcellence from "@/pages/HealthcareMedicalExcellence";
import FinancialRiskManagement from "@/pages/FinancialRiskManagement";
import MicroCredentials from "@/pages/MicroCredentials";
import CorporateDevelopment from "@/pages/CorporateDevelopment";
import ProgrammeDetail from "@/pages/ProgrammeDetail";

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/programmes" component={Programmes} />
          <Route path="/programmes/executive-education" component={ExecutiveEducation} />
          <Route path="/programmes/executive-education/transformation-leadership" component={TransformationLeadership} />
          <Route path="/programmes/executive-education/sustainability-transition" component={SustainabilityTransition} />
          <Route path="/programmes/executive-education/healthcare-medical-excellence" component={HealthcareMedicalExcellence} />
          <Route path="/programmes/executive-education/financial-risk-management" component={FinancialRiskManagement} />
          <Route path="/programmes/micro-credentials" component={MicroCredentials} />
          <Route path="/programmes/corporate-development" component={CorporateDevelopment} />
          <Route path="/programmes/:id" component={ProgrammeDetail} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
          <Route path="/apply" component={Apply} />
          <Route path="/faqs" component={FAQs} />
          <Route path="/blog" component={Blog} />
          <Route path="/blog/:id" component={BlogPost} />
          <Route path="/admin" component={AdminRedirect} />
          <Route path="/admin/login" component={AdminLogin} />
          <Route path="/admin/dashboard" component={AdminDashboard} />
          <Route path="/admin/leads" component={LeadManagement} />
          <Route path="/admin/programmes" component={ProgrammeManagement} />
          <Route path="/admin/faculty" component={FacultyManagement} />
          <Route path="/admin/team-profiles" component={TeamProfilesManagement} />
          <Route path="/admin/cohorts" component={CohortManagement} />
          <Route path="/admin/blog" component={BlogManagement} />
          <Route path="/admin/testimonials" component={TestimonialsManagement} />
          <Route path="/admin/faqs" component={FAQManagement} />
          <Route path="/admin/homepage-editor" component={HomepageContentEditor} />
          <Route path="/admin/about-editor" component={AboutContentEditor} />
          <Route path="/admin/site-settings" component={SiteSettingsPage} />
          <Route path="/admin/page-builder" component={PageBuilder} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LanguageProvider>
          <Toaster />
          <Router />
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
