import React from 'react';
import Header from './components/layout/Header';
import HeroSection from './components/sections/HeroSection';
import ServicesSection from './components/sections/ServicesSection';
import AboutSection from './components/sections/AboutSection';
import TeamSection from './components/sections/TeamSection';
import BlogSection from './components/sections/BlogSection';
import ContactSection from './components/sections/ContactSection';
import Footer from './components/layout/Footer';
import './index.css';

function App() {
  return (
    <div className="text-[oklch(0.145_0_0)] text-sm not-italic normal-nums font-normal accent-auto bg-white box-border block tracking-[normal] leading-[21px] list-outside list-disc outline-[oklab(0.708_0_0_/_0.5)] text-start indent-[0px] normal-case visible border-separate font-ui_sans_serif">
      <div className="box-border outline-[oklab(0.708_0_0_/_0.5)]">
        <div className="box-border h-[952px] outline-[oklab(0.708_0_0_/_0.5)] translate-y-12">
          <div className="fixed items-center bg-white border-b-neutral-200 box-border flex shrink-0 h-12 justify-between outline-[oklab(0.708_0_0_/_0.5)] w-full z-[999] p-2 border-t-black/10 border-x-black/10 border-b border-solid -top-12 inset-x-0">
            <a href="https://www.figma.com/community/make" className="items-center box-border flex outline-[oklab(0.708_0_0_/_0.5)] p-1 rounded-[5px]">
              <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-1.svg" alt="Icon" className="box-border h-6 outline-[oklab(0.708_0_0_/_0.5)] w-6" />
            </a>
            <div className="items-center box-border gap-x-3 flex outline-[oklab(0.708_0_0_/_0.5)] gap-y-3">
              <a href="https://www.figma.com/report-abuse?reported_content=dime-dawn-61541920.figma.site" title="Report" aria-label="Report" className="items-center box-border flex outline-[oklab(0.708_0_0_/_0.5)] border border-neutral-200 p-1 rounded-[5px] border-solid">
                <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-2.svg" alt="Icon" className="box-border h-6 outline-[oklab(0.708_0_0_/_0.5)] w-6" />
              </a>
              <a href="https://www.figma.com/community/file/1536127370046459336" className="text-white text-[11px] font-[450] items-center bg-stone-900 box-border flex tracking-[0.055px] leading-4 min-h-8 outline-[oklab(0.708_0_0_/_0.5)] text-center pl-1 pr-3 py-1 rounded-[5px] font-inter">
                <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-3.svg" alt="Icon" className="box-border h-6 outline-[oklab(0.708_0_0_/_0.5)] w-6" />
                Remix with Figma Make
              </a>
            </div>
          </div>
          <div className="fixed box-border h-[952px] outline-[oklab(0.708_0_0_/_0.5)] overflow-auto inset-0">
            <div className="relative box-border basis-0 grow shrink-0 h-[952px] min-h-px min-w-px outline-[oklab(0.708_0_0_/_0.5)] w-full">
              <div className="bg-white box-border min-h-[952px] outline-[oklab(0.708_0_0_/_0.5)]">
                <Header />
                <HeroSection />
                <ServicesSection />
                <AboutSection />
                <TeamSection />
                <BlogSection />
                <ContactSection />
                <Footer />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
