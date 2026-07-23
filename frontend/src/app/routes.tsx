import { createBrowserRouter } from "react-router";
import { Root } from "./components/root";
import { AppLayout } from "./components/app-layout";
import { LandingPage } from "./pages/landing-page";
import { AssessmentForm } from "./pages/assessment-form";
import { CareerResults } from "./pages/career-results";
import { ResumeAnalyzer } from "./pages/resume-analyzer";
import { ChatBot } from "./pages/chatbot";
import { SkillGap } from "./pages/skill-gap";
import { Dashboard } from "./pages/dashboard";
import { Login } from "./pages/login";
import { Signup } from "./pages/signup";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: LandingPage },
      { path: "login", Component: Login },
      { path: "signup", Component: Signup },
    ],
  },
  {
    path: "/",
    Component: AppLayout,
    children: [
      { path: "dashboard", Component: Dashboard },
      { path: "assessment", Component: AssessmentForm },
      { path: "results", Component: CareerResults },
      { path: "resume", Component: ResumeAnalyzer },
      { path: "chatbot", Component: ChatBot },
      { path: "skill-gap", Component: SkillGap },
    ],
  },
]);
