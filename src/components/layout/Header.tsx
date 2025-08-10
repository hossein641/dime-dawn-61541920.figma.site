import React, { useState } from 'react';
import { navigationData } from '../../data/navigationData';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_1px_3px_0px,rgba(0,0,0,0.1)_0px_1px_2px_-1px] box-border outline-[oklab(0.708_0_0_/_0.5)] z-50 top-0">
      <div className="box-border max-w-[1120px] outline-[oklab(0.708_0_0_/_0.5)] mx-auto px-3.5 md:px-7">
        <div className="items-center box-border flex justify-between outline-[oklab(0.708_0_0_/_0.5)] py-3.5">
          <div className="items-center box-border flex outline-[oklab(0.708_0_0_/_0.5)]">
            <div className="box-border shrink-0 outline-[oklab(0.708_0_0_/_0.5)]">
              <h1 className="text-gray-950 text-[21px] font-bold box-border leading-7 outline-[oklab(0.708_0_0_/_0.5)]">AutoTech Venture</h1>
            </div>
          </div>
          <nav className="box-border hidden min-h-0 min-w-0 outline-[oklab(0.708_0_0_/_0.5)] md:block md:min-h-[auto] md:min-w-[auto]">
            <div className="items-baseline box-border flex outline-[oklab(0.708_0_0_/_0.5)] ml-[35px]">
              {navigationData.mainNavigation.map((item) => (
                <a 
                  key={item.id} 
                  href={item.href} 
                  className={item.id === 'contact' ? "text-[oklch(0.21_0.034_264.665)] box-border block min-h-0 min-w-0 outline-[oklab(0.708_0_0_/_0.5)] px-[10.5px] py-[7px] rounded-[6.75px] md:min-h-[auto] md:min-w-[auto]" : "text-[oklch(0.21_0.034_264.665)] box-border block min-h-0 min-w-0 outline-[oklab(0.708_0_0_/_0.5)] mr-7 px-[10.5px] py-[7px] rounded-[6.75px] md:min-h-[auto] md:min-w-[auto]"}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
          <div className="box-border hidden min-h-0 min-w-0 outline-[oklab(0.708_0_0_/_0.5)] md:block md:min-h-[auto] md:min-w-[auto]">
            <button className="text-[oklch(1_0_0)] text-[12.25px] font-medium items-center bg-gray-950 gap-x-[7px] inline-flex shrink-0 h-[31.5px] justify-center leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[7px] text-center text-nowrap px-3.5 py-[7px] rounded-[6.75px]">Get Started</button>
          </div>
          <div className="box-border block min-h-[auto] min-w-[auto] outline-[oklab(0.708_0_0_/_0.5)] md:hidden md:min-h-0 md:min-w-0">
            <button 
              className="text-[12.25px] font-medium items-center bg-transparent gap-x-[5.25px] inline-flex shrink-0 h-7 justify-center leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[5.25px] text-center text-nowrap px-[8.75px] py-0 rounded-[6.75px]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-4.svg" alt="Icon" className="box-border shrink-0 h-3.5 outline-[oklab(0.708_0_0_/_0.5)] text-nowrap w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
