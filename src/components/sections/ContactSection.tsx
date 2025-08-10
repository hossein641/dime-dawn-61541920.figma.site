import React, { useState } from 'react';
import { contactData } from '../../data/contactData';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    service: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <section className="bg-[oklch(0.985_0.002_247.839)] box-border outline-[oklab(0.708_0_0_/_0.5)] py-[70px]">
      <div className="box-border max-w-[1120px] outline-[oklab(0.708_0_0_/_0.5)] mx-auto px-3.5 md:px-7">
        <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] text-center mb-14">
          <h2 className="text-[oklch(0.21_0.034_264.665)] text-[31.5px] font-bold box-border leading-[35px] outline-[oklab(0.708_0_0_/_0.5)] mb-3.5">Ready to Transform Your Business?</h2>
          <p className="text-[oklch(0.446_0.03_256.802)] text-[17.5px] box-border leading-[24.5px] max-w-2xl outline-[oklab(0.708_0_0_/_0.5)] mx-auto">
            Get in touch with our team to discuss how we can help you leverage AI and 
            automation to drive your business forward.
          </p>
        </div>
        <div className="box-border gap-x-[42px] grid grid-cols-none outline-[oklab(0.708_0_0_/_0.5)] gap-y-[42px] md:grid-cols-[repeat(2,minmax(0px,1fr))]">
          <div className="bg-white box-border gap-x-[21px] flex flex-col outline-[oklab(0.708_0_0_/_0.5)] gap-y-[21px] border rounded-[12.75px] border-solid border-black/10">
            <div className="items-start box-border gap-x-[5.25px] grid auto-rows-min grid-rows-[auto_auto] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[5.25px] pt-[21px] px-[21px]">
              <h4 className="box-border leading-[14px] outline-[oklab(0.708_0_0_/_0.5)]">Send us a Message</h4>
            </div>
            <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] pb-[21px] px-[21px]">
              <form onSubmit={handleSubmit}>
                <div className="box-border gap-x-3.5 grid grid-cols-none outline-[oklab(0.708_0_0_/_0.5)] gap-y-3.5 mb-[21px] md:grid-cols-[repeat(2,minmax(0px,1fr))]">
                  <div className="box-border outline-[oklab(0.708_0_0_/_0.5)]">
                    <label className="text-[oklch(0.373_0.034_259.733)] text-[12.25px] font-medium box-border block leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] mb-[7px]">First Name</label>
                    <input 
                      name="firstName"
                      placeholder="Your first name" 
                      className="text-sm bg-gray-100 box-border flex h-[31.5px] leading-[21px] outline-[oklab(0.708_0_0_/_0.5)] w-full border px-[10.5px] py-[3.5px] rounded-[6.75px] border-solid border-transparent md:text-[12.25px] md:leading-[17.5px]"
                      value={formData.firstName}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="box-border outline-[oklab(0.708_0_0_/_0.5)]">
                    <label className="text-[oklch(0.373_0.034_259.733)] text-[12.25px] font-medium box-border block leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] mb-[7px]">Last Name</label>
                    <input 
                      name="lastName"
                      placeholder="Your last name" 
                      className="text-sm bg-gray-100 box-border flex h-[31.5px] leading-[21px] outline-[oklab(0.708_0_0_/_0.5)] w-full border px-[10.5px] py-[3.5px] rounded-[6.75px] border-solid border-transparent md:text-[12.25px] md:leading-[17.5px]"
                      value={formData.lastName}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] mb-[21px]">
                  <label className="text-[oklch(0.373_0.034_259.733)] text-[12.25px] font-medium box-border block leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] mb-[7px]">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    placeholder="your.email@example.com" 
                    className="text-sm bg-gray-100 box-border flex h-[31.5px] leading-[21px] outline-[oklab(0.708_0_0_/_0.5)] w-full border px-[10.5px] py-[3.5px] rounded-[6.75px] border-solid border-transparent md:text-[12.25px] md:leading-[17.5px]"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] mb-[21px]">
                  <label className="text-[oklch(0.373_0.034_259.733)] text-[12.25px] font-medium box-border block leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] mb-[7px]">Company</label>
                  <input 
                    name="company"
                    placeholder="Your company name" 
                    className="text-sm bg-gray-100 box-border flex h-[31.5px] leading-[21px] outline-[oklab(0.708_0_0_/_0.5)] w-full border px-[10.5px] py-[3.5px] rounded-[6.75px] border-solid border-transparent md:text-[12.25px] md:leading-[17.5px]"
                    value={formData.company}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] mb-[21px]">
                  <label className="text-[oklch(0.373_0.034_259.733)] text-[12.25px] font-medium box-border block leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] mb-[7px]">Service Interested In</label>
                  <select 
                    name="service"
                    className="bg-transparent leading-[normal] outline-[oklab(0.708_0_0_/_0.5)] w-full px-[10.5px] py-[7px] rounded-[6.75px] border-[oklch(0.872_0.01_258.338)]"
                    value={formData.service}
                    onChange={handleInputChange}
                  >
                    {contactData.serviceOptions.map((option) => (
                      <option key={option.value} value={option.value} className="items-center box-border gap-x-[7px] min-h-6 min-w-6 outline-[oklab(0.708_0_0_/_0.5)] gap-y-[7px] pb-0 px-0">
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] mb-[21px]">
                  <label className="text-[oklch(0.373_0.034_259.733)] text-[12.25px] font-medium box-border block leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] mb-[7px]">Message</label>
                  <textarea 
                    name="message"
                    placeholder="Tell us about your project and how we can help..." 
                    className="text-sm bg-gray-100 box-border flex leading-[21px] min-h-14 outline-[oklab(0.708_0_0_/_0.5)] w-full px-[10.5px] py-[7px] rounded-[6.75px] border-transparent md:text-[12.25px] md:leading-[17.5px]"
                    value={formData.message}
                    onChange={handleInputChange}
                  />
                </div>
                <button type="submit" className="text-[oklch(1_0_0)] text-[12.25px] font-medium items-center bg-[oklch(0.546_0.245_262.881)] gap-x-[7px] inline-flex shrink-0 h-[31.5px] justify-center leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[7px] text-center text-nowrap w-full px-3.5 py-[7px] rounded-[6.75px]">Send Message</button>
              </form>
            </div>
          </div>
          <div className="box-border outline-[oklab(0.708_0_0_/_0.5)]">
            <div className="bg-white box-border gap-x-[21px] flex flex-col outline-[oklab(0.708_0_0_/_0.5)] gap-y-[21px] border mb-7 rounded-[12.75px] border-solid border-black/10">
              <div className="items-start box-border gap-x-[5.25px] grid auto-rows-min grid-rows-[auto_auto] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[5.25px] pt-[21px] px-[21px]">
                <h4 className="items-center box-border flex leading-[14px] outline-[oklab(0.708_0_0_/_0.5)]">
                  <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-16.svg" alt="Icon" className="text-[oklch(0.546_0.245_262.881)] box-border h-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] w-[17.5px] mr-[7px]" />
                  <span className="box-border block outline-[oklab(0.708_0_0_/_0.5)]">Our Location</span>
                </h4>
              </div>
              <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] pb-[21px] px-[21px]">
                <p className="text-[oklch(0.446_0.03_256.802)] box-border outline-[oklab(0.708_0_0_/_0.5)] mb-3.5">Based in Dayton, Ohio, serving businesses throughout the region.</p>
                <div className="box-border outline-[oklab(0.708_0_0_/_0.5)]">
                  <p className="font-medium box-border outline-[oklab(0.708_0_0_/_0.5)] mb-[7px]">{contactData.location.company}</p>
                  <p className="text-[oklch(0.446_0.03_256.802)] box-border outline-[oklab(0.708_0_0_/_0.5)] mb-[7px]">{contactData.location.address}</p>
                  <p className="text-[oklch(0.446_0.03_256.802)] box-border outline-[oklab(0.708_0_0_/_0.5)] mb-[7px]">{contactData.location.city}</p>
                  <p className="text-[oklch(0.446_0.03_256.802)] box-border outline-[oklab(0.708_0_0_/_0.5)]">{contactData.location.country}</p>
                </div>
              </div>
            </div>
            <div className="bg-white box-border gap-x-[21px] flex flex-col outline-[oklab(0.708_0_0_/_0.5)] gap-y-[21px] border mb-7 rounded-[12.75px] border-solid border-black/10">
              <div className="items-start box-border gap-x-[5.25px] grid auto-rows-min grid-rows-[auto_auto] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[5.25px] pt-[21px] px-[21px]">
                <h4 className="box-border leading-[14px] outline-[oklab(0.708_0_0_/_0.5)]">Contact Information</h4>
              </div>
              <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] pb-[21px] px-[21px]">
                {contactData.contactInfo.map((info) => (
                  <div key={info.id} className="items-center box-border flex outline-[oklab(0.708_0_0_/_0.5)] mb-3.5">
                    <img src={info.icon} alt="Icon" className="text-[oklch(0.546_0.245_262.881)] box-border h-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] w-[17.5px] mr-[10.5px]" />
                    <div className="box-border outline-[oklab(0.708_0_0_/_0.5)]">
                      <p className="font-medium box-border outline-[oklab(0.708_0_0_/_0.5)]">{info.value}</p>
                      <p className="text-[oklch(0.446_0.03_256.802)] text-[12.25px] box-border leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)]">{info.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-[oklch(0.97_0.014_254.604)] box-border gap-x-[21px] flex flex-col outline-[oklab(0.708_0_0_/_0.5)] gap-y-[21px] border rounded-[12.75px] border-solid border-[oklch(0.882_0.059_254.128)]">
              <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] p-[21px]">
                <h3 className="text-[oklch(0.379_0.146_265.522)] font-semibold box-border outline-[oklab(0.708_0_0_/_0.5)] mb-[7px]">Free Consultation</h3>
                <p className="text-[oklch(0.424_0.199_265.638)] text-[12.25px] box-border leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] mb-3.5">
                  Schedule a complimentary 30-minute consultation to discuss your business 
                  needs and explore how our solutions can help you achieve your goals.
                </p>
                <button className="text-[oklch(0.546_0.245_262.881)] text-[12.25px] font-medium items-center bg-white gap-x-[7px] inline-flex shrink-0 h-[31.5px] justify-center leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[7px] text-center text-nowrap border px-3.5 py-[7px] rounded-[6.75px] border-solid border-[oklch(0.546_0.245_262.881)]">Book Consultation</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
