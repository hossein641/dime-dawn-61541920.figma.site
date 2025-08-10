import React from 'react';
import { aboutData } from '../../data/aboutData';

export default function AboutSection() {
  return (
    <section className="bg-[oklch(0.985_0.002_247.839)] box-border outline-[oklab(0.708_0_0_/_0.5)] py-[70px]">
      <div className="box-border max-w-[1120px] outline-[oklab(0.708_0_0_/_0.5)] mx-auto px-3.5 md:px-7">
        <div className="items-center box-border gap-x-14 grid grid-cols-none outline-[oklab(0.708_0_0_/_0.5)] gap-y-14 md:grid-cols-[repeat(2,minmax(0px,1fr))]">
          <div className="box-border outline-[oklab(0.708_0_0_/_0.5)]">
            <div className="items-center box-border flex outline-[oklab(0.708_0_0_/_0.5)] mb-[21px]">
              <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-16.svg" alt="Icon" className="text-[oklch(0.546_0.245_262.881)] box-border h-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] w-[17.5px] mr-[7px]" />
              <span className="text-[oklch(0.424_0.199_265.638)] text-[10.5px] font-medium items-center bg-[oklch(0.932_0.032_255.585)] box-border gap-x-[3.5px] flex shrink-0 justify-center leading-[14px] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[3.5px] text-nowrap w-fit border overflow-hidden px-[7px] py-[1.75px] rounded-[6.75px] border-solid border-transparent">Dayton, Ohio</span>
            </div>
            <h2 className="text-[oklch(0.21_0.034_264.665)] text-[31.5px] font-bold box-border leading-[35px] outline-[oklab(0.708_0_0_/_0.5)] mb-[21px]">Leading Ohio's Digital Innovation</h2>
            <p className="text-[oklch(0.446_0.03_256.802)] text-[15.75px] box-border leading-[24.5px] outline-[oklab(0.708_0_0_/_0.5)] mb-[21px]">
              AutoTech Venture is a premier technology consultancy based in Dayton, Ohio, 
              specializing in AI-driven solutions for small businesses. Our team combines 
              deep academic knowledge with practical industry experience to deliver 
              transformative technology solutions.
            </p>
            <p className="text-[oklch(0.446_0.03_256.802)] text-[15.75px] box-border leading-[24.5px] outline-[oklab(0.708_0_0_/_0.5)] mb-7">
              With two PhD-level computer scientists at our core, we bring unparalleled 
              expertise to every project. We understand the unique challenges facing Ohio 
              businesses and provide tailored solutions that drive real results.
            </p>
            <div className="box-border gap-x-[21px] grid grid-cols-[repeat(2,minmax(0px,1fr))] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[21px]">
              {aboutData.stats.map((stat) => (
                <div key={stat.id} className="box-border outline-[oklab(0.708_0_0_/_0.5)] text-center">
                  <div className="items-center box-border flex justify-center outline-[oklab(0.708_0_0_/_0.5)] mb-[7px]">
                    <img src={stat.icon} alt="Icon" className="text-[oklch(0.546_0.245_262.881)] box-border h-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] w-[17.5px] mr-[7px]" />
                    <span className="text-[oklch(0.21_0.034_264.665)] text-[26.25px] font-bold box-border block leading-[31.5px] outline-[oklab(0.708_0_0_/_0.5)]">{stat.value}</span>
                  </div>
                  <p className="text-[oklch(0.446_0.03_256.802)] text-[12.25px] box-border leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative box-border outline-[oklab(0.708_0_0_/_0.5)]">
            <div className="bg-white box-border gap-x-[21px] flex flex-col outline-[oklab(0.708_0_0_/_0.5)] gap-y-[21px] border overflow-hidden rounded-[12.75px] border-solid border-black/10">
              <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] pb-[21px]">
                <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/2.jpg" alt="Team collaboration and innovation" className="box-border h-[280px] max-w-full object-cover outline-[oklab(0.708_0_0_/_0.5)] w-full" />
              </div>
            </div>
            <div className="absolute bg-white bottom-[-21px] shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_10px_15px_-3px,rgba(0,0,0,0.1)_0px_4px_6px_-4px] box-border gap-x-[21px] flex flex-col left-[-21px] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[21px] border rounded-[12.75px] border-solid border-black/10">
              <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] p-[21px]">
                <div className="items-center box-border flex outline-[oklab(0.708_0_0_/_0.5)]">
                  <div className="bg-[oklch(0.723_0.219_149.579)] box-border h-[10.5px] outline-[oklab(0.708_0_0_/_0.5)] w-[10.5px] mr-[10.5px] rounded-[3.35544e+07px]"></div>
                  <span className="font-medium box-border block outline-[oklab(0.708_0_0_/_0.5)]">Serving Ohio Businesses</span>
                </div>
                <p className="text-[oklch(0.446_0.03_256.802)] text-[12.25px] box-border leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] mt-[3.5px]">Dayton • Columbus • Cincinnati</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
