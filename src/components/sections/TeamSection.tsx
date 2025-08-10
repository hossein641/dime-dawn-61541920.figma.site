import React from 'react';
import { teamData } from '../../data/teamData';

export default function TeamSection() {
  return (
    <section className="bg-white box-border outline-[oklab(0.708_0_0_/_0.5)] py-[70px]">
      <div className="box-border max-w-[1120px] outline-[oklab(0.708_0_0_/_0.5)] mx-auto px-3.5 md:px-7">
        <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] text-center mb-14">
          <h2 className="text-[oklch(0.21_0.034_264.665)] text-[31.5px] font-bold box-border leading-[35px] outline-[oklab(0.708_0_0_/_0.5)] mb-3.5">Meet Our Expert Team</h2>
          <p className="text-[oklch(0.446_0.03_256.802)] text-[17.5px] box-border leading-[24.5px] max-w-2xl outline-[oklab(0.708_0_0_/_0.5)] mx-auto">
            Our leadership team combines advanced academic credentials with practical 
            industry experience to deliver exceptional results for our clients.
          </p>
        </div>
        <div className="box-border gap-x-7 grid grid-cols-none outline-[oklab(0.708_0_0_/_0.5)] gap-y-7 mb-14 md:grid-cols-[repeat(2,minmax(0px,1fr))]">
          {teamData.leadership.map((member) => (
            <div key={member.id} className="bg-white box-border gap-x-[21px] flex flex-col outline-[oklab(0.708_0_0_/_0.5)] gap-y-[21px] border overflow-hidden rounded-[12.75px] border-solid border-black/10">
              <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] pb-[21px]">
                <div className="aspect-square box-border outline-[oklab(0.708_0_0_/_0.5)] overflow-hidden">
                  <img src={member.image} alt={member.name} className="box-border h-full max-w-full object-cover outline-[oklab(0.708_0_0_/_0.5)] w-full" />
                </div>
                <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] p-[21px]">
                  <div className="items-start box-border flex justify-between outline-[oklab(0.708_0_0_/_0.5)] mb-3.5">
                    <div className="box-border outline-[oklab(0.708_0_0_/_0.5)]">
                      <h3 className="text-[oklch(0.21_0.034_264.665)] text-[17.5px] font-semibold box-border leading-[24.5px] outline-[oklab(0.708_0_0_/_0.5)] mb-[3.5px]">{member.name}</h3>
                      <p className="text-[oklch(0.546_0.245_262.881)] font-medium box-border outline-[oklab(0.708_0_0_/_0.5)] mb-[7px]">{member.title}</p>
                      <div className="items-center box-border flex outline-[oklab(0.708_0_0_/_0.5)] mb-[7px]">
                        <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-20.svg" alt="Icon" className="text-[oklch(0.551_0.027_264.364)] box-border h-3.5 outline-[oklab(0.708_0_0_/_0.5)] w-3.5 mr-[7px]" />
                        <span className="text-[10.5px] font-medium items-center box-border gap-x-[3.5px] flex shrink-0 justify-center leading-[14px] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[3.5px] text-nowrap w-fit border overflow-hidden px-[7px] py-[1.75px] rounded-[6.75px] border-solid border-black/10">{member.degree}</span>
                      </div>
                      <p className="text-[oklch(0.446_0.03_256.802)] text-[12.25px] box-border leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] mb-[10.5px]">{member.specialization}</p>
                    </div>
                  </div>
                  <p className="text-[oklch(0.446_0.03_256.802)] box-border outline-[oklab(0.708_0_0_/_0.5)] mb-3.5">{member.bio}</p>
                  <div className="box-border gap-x-[7px] flex flex-wrap outline-[oklab(0.708_0_0_/_0.5)] gap-y-[7px] mb-3.5">
                    {member.skills.map((skill, index) => (
                      <span key={index} className="text-gray-950 text-[10.5px] font-medium items-center bg-[oklch(0.95_0.0058_264.53)] box-border gap-x-[3.5px] flex shrink-0 justify-center leading-[14px] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[3.5px] text-nowrap w-fit border overflow-hidden px-[7px] py-[1.75px] rounded-[6.75px] border-solid border-transparent">{skill}</span>
                    ))}
                  </div>
                  <div className="box-border flex outline-[oklab(0.708_0_0_/_0.5)]">
                    <button className="text-[oklch(0.707_0.022_261.325)] bg-transparent block outline-[oklab(0.708_0_0_/_0.5)] text-center mr-[10.5px] p-[7px]">
                      <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-21.svg" alt="Icon" className="box-border h-3.5 outline-[oklab(0.708_0_0_/_0.5)] w-3.5" />
                    </button>
                    <button className="text-[oklch(0.707_0.022_261.325)] bg-transparent block outline-[oklab(0.708_0_0_/_0.5)] text-center p-[7px]">
                      <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-22.svg" alt="Icon" className="box-border h-3.5 outline-[oklab(0.708_0_0_/_0.5)] w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="box-border outline-[oklab(0.708_0_0_/_0.5)]">
          <h3 className="text-[oklch(0.21_0.034_264.665)] text-[21px] font-semibold box-border leading-7 outline-[oklab(0.708_0_0_/_0.5)] text-center mb-7">Our Extended Team</h3>
          <div className="box-border gap-x-[21px] grid grid-cols-none outline-[oklab(0.708_0_0_/_0.5)] gap-y-[21px] md:grid-cols-[repeat(3,minmax(0px,1fr))]">
            {teamData.extendedTeam.map((member) => (
              <div key={member.id} className="bg-white box-border gap-x-[21px] flex flex-col outline-[oklab(0.708_0_0_/_0.5)] gap-y-[21px] text-center border p-[21px] rounded-[12.75px] border-solid border-black/10">
                <div className="items-start box-border gap-x-[5.25px] grid auto-rows-min grid-rows-[auto_auto] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[5.25px] pt-[21px] px-[21px]">
                  <h4 className="text-[15.75px] font-medium box-border leading-[24.5px] outline-[oklab(0.708_0_0_/_0.5)]">{member.title}</h4>
                </div>
                <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] pb-[21px] px-[21px]">
                  <p className="text-[oklch(0.446_0.03_256.802)] box-border outline-[oklab(0.708_0_0_/_0.5)]">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] text-center mt-[42px]">
          <div className="items-center bg-[oklch(0.97_0.014_254.604)] box-border inline-flex outline-[oklab(0.708_0_0_/_0.5)] px-3.5 py-[7px] rounded-[3.35544e+07px]">
            <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-23.svg" alt="Icon" className="text-[oklch(0.546_0.245_262.881)] box-border h-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] w-[17.5px] mr-[7px]" />
            <span className="text-[oklch(0.424_0.199_265.638)] font-medium box-border block outline-[oklab(0.708_0_0_/_0.5)]">PhD-Level Expertise • Ohio-Based Team</span>
          </div>
        </div>
      </div>
    </section>
  );
}
