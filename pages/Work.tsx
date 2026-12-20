import React from 'react';
import ContactFooter from '../components/ContactFooter';
import WorkHeaderSection from '../components/sections/WorkHeaderSection';
import WorkCarouselSection from '../components/sections/WorkCarouselSection';
import WorkProjectsGridSection from '../components/sections/WorkProjectsGridSection';
import { SiteHead } from '../utils/seo';

const Work: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen relative overflow-x-hidden">
      <SiteHead
        title="Work & Projects — Rishab Dugar"
        description="Selected projects and work by Rishab Dugar: AI-driven systems, automation platforms, and scalable backend infrastructure."
        path="/work"
      />
      <WorkHeaderSection />
      <WorkCarouselSection />
      <WorkProjectsGridSection />
      <ContactFooter />
    </div>
  );
};

export default Work;