import React from 'react';
import { footerData } from '../../data/footerData';

export default function Footer() {
  return (
    <footer className="text-white bg-[oklch(0.21_0.034_264.665)] box-border outline-[oklab(0.708_0_0_/_0.5)] py-[42px]">
      <div className="box-border max-w-[1120px] outline-[oklab(0.708_0_0_/_0.5)] mx-auto px-3.5 md:px-7">
        <div className="box-border gap-x-7 grid grid-cols-none outline-[oklab(0.708_0_0_/_0.5)] gap-y-7 md:grid-cols-[repeat(4,minmax(0px,1fr))]">
          <div className="box-border col-end-auto col-start-auto outline-[oklab(0.708_0_0_/_0.5)] md:col-end-[span_2] md:col-start-[span_2]">
            <h3 className="text-[21px] font-bold box-border leading-7 outline-[oklab(0.708_0_0_/_0.5)] mb-3.5">AutoTech Venture</h3>
            <p className="text-[oklch(0.872_0.01_258.338)] box-border max-w-[392px] outline-[oklab(0.708_0_0_/_0.5)] mb-[21px]">
              Empowering Ohio businesses with AI-driven solutions, automation, and 
              professional web services. Led by PhD experts in computer science.
            </p>
            <div className="text-[oklch(0.707_0.022_261.325)] text-[12.25px] items-center box-border flex leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] mb-[7px]">
              <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-32.svg" alt="Icon" className="box-border h-3.5 outline-[oklab(0.708_0_0_/_0.5)] w-3.5 mr-[7px]" />
              <span className="box-border block outline-[oklab(0.708_0_0_/_0.5)]">{footerData.contact.address}</span>
            </div>
            <div className="text-[oklch(0.707_0.022_261.325)] text-[12.25px] items-center box-border flex leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)]">
              <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-33.svg" alt="Icon" className="box-border h-3.5 outline-[oklab(0.708_0_0_/_0.5)] w-3.5 mr-[7px]" />
              <span className="box-border block outline-[oklab(0.708_0_0_/_0.5)]">{footerData.contact.phone}</span>
            </div>
            <div className="text-[oklch(0.707_0.022_261.325)] text-[12.25px] items-center box-border flex leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)]">
              <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-22.svg" alt="Icon" className="box-border h-3.5 outline-[oklab(0.708_0_0_/_0.5)] w-3.5 mr-[7px]" />
              <span className="box-border block outline-[oklab(0.708_0_0_/_0.5)]">{footerData.contact.email}</span>
            </div>
          </div>
          <div className="box-border outline-[oklab(0.708_0_0_/_0.5)]">
            <h4 className="font-semibold box-border outline-[oklab(0.708_0_0_/_0.5)] mb-3.5">Services</h4>
            <ul className="text-[oklch(0.872_0.01_258.338)] box-border list-none outline-[oklab(0.708_0_0_/_0.5)] pl-0">
              {footerData.services.map((service, index) => (
                <li 
                  key={service.id} 
                  className={index === footerData.services.length - 1 ? "box-border outline-[oklab(0.708_0_0_/_0.5)] text-left" : "box-border outline-[oklab(0.708_0_0_/_0.5)] text-left mb-[7px]"}
                >
                  <a href={service.href} className="box-border outline-[oklab(0.708_0_0_/_0.5)]">{service.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="box-border outline-[oklab(0.708_0_0_/_0.5)]">
            <h4 className="font-semibold box-border outline-[oklab(0.708_0_0_/_0.5)] mb-3.5">Company</h4>
            <ul className="text-[oklch(0.872_0.01_258.338)] box-border list-none outline-[oklab(0.708_0_0_/_0.5)] pl-0">
              {footerData.company.map((item, index) => (
                <li 
                  key={item.id} 
                  className={index === footerData.company.length - 1 ? "box-border outline-[oklab(0.708_0_0_/_0.5)] text-left" : "box-border outline-[oklab(0.708_0_0_/_0.5)] text-left mb-[7px]"}
                >
                  <a href={item.href} className="box-border outline-[oklab(0.708_0_0_/_0.5)]">{item.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="text-[oklch(0.707_0.022_261.325)] box-border outline-[oklab(0.708_0_0_/_0.5)] text-center mt-7 pt-7 border-t border-solid border-[oklch(0.278_0.033_256.848)]">
          <p className="box-border outline-[oklab(0.708_0_0_/_0.5)]">© 2025 AutoTech Venture. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
