import React from 'react';
import { servicesData } from '../../data/servicesData';

export default function ServicesSection() {
  return (
    <section className="bg-white box-border outline-[oklab(0.708_0_0_/_0.5)] py-[70px]">
      <div className="box-border max-w-[1120px] outline-[oklab(0.708_0_0_/_0.5)] mx-auto px-3.5 md:px-7">
        <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] text-center mb-14">
          <h2 className="text-[oklch(0.21_0.034_264.665)] text-[31.5px] font-bold box-border leading-[35px] outline-[oklab(0.708_0_0_/_0.5)] mb-3.5">Comprehensive Technology Solutions</h2>
          <p className="text-[oklch(0.446_0.03_256.802)] text-[17.5px] box-border leading-[24.5px] max-w-2xl outline-[oklab(0.708_0_0_/_0.5)] mx-auto">
            From AI-powered automation to professional web services, we provide the complete 
            technology stack your business needs to thrive in the digital age.
          </p>
        </div>
        <div className="box-border gap-x-7 grid grid-cols-none outline-[oklab(0.708_0_0_/_0.5)] gap-y-7 md:grid-cols-[repeat(3,minmax(0px,1fr))]">
          {servicesData.map((service) => (
            <div key={service.id} className="bg-white box-border gap-x-[21px] flex flex-col outline-[oklab(0.708_0_0_/_0.5)] gap-y-[21px] border rounded-[12.75px] border-solid border-black/10">
              <div className="items-start box-border gap-x-[5.25px] grid auto-rows-min grid-rows-[auto_auto] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[5.25px] pt-[21px] px-[21px]">
                <div className={service.iconClass}>
                  <img src={service.icon} alt="Icon" className="box-border h-[21px] outline-[oklab(0.708_0_0_/_0.5)] w-[21px]" />
                </div>
                <h4 className="text-[17.5px] box-border leading-[24.5px] outline-[oklab(0.708_0_0_/_0.5)] mb-[7px]">{service.title}</h4>
                <p className="text-[oklch(0.446_0.03_256.802)] box-border outline-[oklab(0.708_0_0_/_0.5)]">{service.description}</p>
              </div>
              <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] pb-[21px] px-[21px]">
                <ul className="box-border list-none outline-[oklab(0.708_0_0_/_0.5)] mb-[21px] pl-0">
                  {service.features.map((feature, index) => (
                    <li 
                      key={index} 
                      className={index === service.features.length - 1 ? "text-[oklch(0.446_0.03_256.802)] text-[12.25px] items-center box-border flex leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] text-left" : "text-[oklch(0.446_0.03_256.802)] text-[12.25px] items-center box-border flex leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] text-left mb-[7px]"}
                    >
                      <div className="bg-[oklch(0.546_0.245_262.881)] box-border h-[5.25px] outline-[oklab(0.708_0_0_/_0.5)] w-[5.25px] mr-[10.5px] rounded-[3.35544e+07px]"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="text-[12.25px] font-medium items-center bg-white gap-x-[7px] inline-flex shrink-0 h-[31.5px] justify-center leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[7px] text-center text-nowrap w-full border px-[10.5px] py-[7px] rounded-[6.75px] border-solid border-black/10">
                  Learn More
                  <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-10.svg" alt="Icon" className="box-border shrink-0 h-3.5 outline-[oklab(0.708_0_0_/_0.5)] text-nowrap w-3.5 ml-[7px]" />
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] text-center mt-14">
          <button className="text-[oklch(1_0_0)] text-[12.25px] font-medium items-center bg-gray-950 gap-x-[7px] inline-flex shrink-0 h-[35px] justify-center leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[7px] text-nowrap px-[21px] py-0 rounded-[6.75px]">Schedule a Consultation</button>
        </div>
      </div>
    </section>
  );
}
