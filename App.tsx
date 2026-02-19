import React, { useState, useEffect } from 'react';
import {
  HERO_SECTION_CONTENT, CONTACT_FORM_SECTION_CONTENT,
  TESTIMONIALS_SECTION_CONTENT, SERVICES_SECTION_CONTENT, BONUSES_SECTION_CONTENT,
  REST_PHRASE_SECTION_CONTENT, TEAM_SECTION_CONTENT, FAQ_SECTION_CONTENT,
  CONTACT_INFO_SECTION_CONTENT, FINAL_CTA_SECTION_CONTENT,
  TESTIMONIALS_DATA, SERVICES_DATA, TEAM_DATA, BONUSES_DATA, FAQ_DATA,
  CONTACT_INFO_DATA,
  ACHIEVEMENTS_SECTION_CONTENT, ACHIEVEMENTS_DATA,
  COMPARISON_SECTION_CONTENT, COMPARISON_TABLE_DATA,
} from './constants';

import { HelloBar } from './components/HelloBar';
import { MenuBar } from './components/MenuBar'; // Import MenuBar
import { HeroSection } from './components/HeroSection';
import { ContactFormSection } from './components/ContactFormSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ServicesSection } from './components/ServicesSection';
import { AchievementsSection } from './components/AchievementsSection';
import { BonusesGuaranteesSection } from './components/BonusesGuaranteesSection';
import { RestPhraseSection } from './components/RestPhraseSection';
import { TeamSection } from './components/TeamSection';
import { FAQSection } from './components/FAQSection';
import { ComparisonTableSection } from './components/ComparisonTableSection';
import { ContactInfoMapSection } from './components/ContactInfoMapSection';
import { FinalCTASection } from './components/FinalCTASection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className={`relative bg-white font-sans text-gray-600 antialiased`}>
      {/* HelloBar only needs contactInfo now */}
      <HelloBar contactInfo={CONTACT_INFO_DATA} />

      {/* MenuBar handles Logo and Navigation (Whatsapp/Email) */}
      <MenuBar
        contactInfo={CONTACT_INFO_DATA}
      />

      <main className="max-w-screen-xl mx-auto">
        <HeroSection content={HERO_SECTION_CONTENT} />
        <ContactFormSection /> {/* ContactFormSection no longer needs content prop as it reads from constants */}
        <TestimonialsSection content={TESTIMONIALS_SECTION_CONTENT} testimonials={TESTIMONIALS_DATA} />
        <ServicesSection content={SERVICES_SECTION_CONTENT} services={SERVICES_DATA} />
        <AchievementsSection content={ACHIEVEMENTS_SECTION_CONTENT} achievements={ACHIEVEMENTS_DATA} />
        <BonusesGuaranteesSection content={BONUSES_SECTION_CONTENT} bonuses={BONUSES_DATA} />
        <RestPhraseSection content={REST_PHRASE_SECTION_CONTENT} />
        <TeamSection content={TEAM_SECTION_CONTENT} teamMembers={TEAM_DATA} />
        <ComparisonTableSection content={COMPARISON_SECTION_CONTENT} tableData={COMPARISON_TABLE_DATA} />
        <FAQSection content={FAQ_SECTION_CONTENT} faqs={FAQ_DATA} />
        <ContactInfoMapSection content={CONTACT_INFO_SECTION_CONTENT} />
        <FinalCTASection content={FINAL_CTA_SECTION_CONTENT} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
