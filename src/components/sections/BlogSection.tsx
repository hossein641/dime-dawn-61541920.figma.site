import React, { useState } from 'react';
import { blogData } from '../../data/blogData';

export default function BlogSection() {
  const [activeFilter, setActiveFilter] = useState('All');

  return (
    <section className="bg-white box-border outline-[oklab(0.708_0_0_/_0.5)] py-[70px]">
      <div className="box-border max-w-[1120px] outline-[oklab(0.708_0_0_/_0.5)] mx-auto px-3.5 md:px-7">
        <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] text-center mb-14">
          <h2 className="text-[oklch(0.21_0.034_264.665)] text-[31.5px] font-bold box-border leading-[35px] outline-[oklab(0.708_0_0_/_0.5)] mb-3.5">Insights & Industry Expertise</h2>
          <p className="text-[oklch(0.446_0.03_256.802)] text-[17.5px] box-border leading-[24.5px] max-w-2xl outline-[oklab(0.708_0_0_/_0.5)] mx-auto">
            Stay updated with the latest trends in AI, automation, and digital transformation. 
            Our expert insights help you make informed decisions for your business.
          </p>
        </div>
        <div className="box-border gap-x-[7px] flex flex-wrap justify-center outline-[oklab(0.708_0_0_/_0.5)] gap-y-[7px] mb-[42px]">
          {blogData.categories.map((category) => (
            <button 
              key={category}
              className={activeFilter === category ? "text-[oklch(1_0_0)] text-[12.25px] font-medium items-center bg-[oklch(0.546_0.245_262.881)] gap-x-[5.25px] flex shrink-0 h-7 justify-center leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[5.25px] text-center text-nowrap px-[10.5px] py-0 rounded-[6.75px]" : "text-[12.25px] font-medium items-center bg-white gap-x-[5.25px] flex shrink-0 h-7 justify-center leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[5.25px] text-center text-nowrap border px-[10.5px] py-0 rounded-[6.75px] border-solid border-[oklch(0.872_0.01_258.338)]"}
              onClick={() => setActiveFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="bg-white box-border gap-x-[21px] flex flex-col outline-[oklab(0.708_0_0_/_0.5)] gap-y-[21px] border overflow-hidden mb-14 rounded-[12.75px] border-solid border-black/10">
          <div className="box-border gap-x-0 grid grid-cols-none outline-[oklab(0.708_0_0_/_0.5)] gap-y-0 md:grid-cols-[repeat(2,minmax(0px,1fr))]">
            <div className="relative box-border outline-[oklab(0.708_0_0_/_0.5)]">
              <img src={blogData.featuredPost.image} alt={blogData.featuredPost.title} className="box-border h-full max-w-full min-h-[280px] object-cover outline-[oklab(0.708_0_0_/_0.5)] w-full" />
              <span className="absolute text-white text-[10.5px] font-medium items-center bg-[oklch(0.546_0.245_262.881)] box-border gap-x-[3.5px] flex shrink-0 justify-center leading-[14px] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[3.5px] text-nowrap w-fit border overflow-hidden px-[7px] py-[1.75px] rounded-[6.75px] border-solid border-transparent left-3.5 top-3.5">Featured</span>
            </div>
            <div className="box-border flex flex-col justify-center outline-[oklab(0.708_0_0_/_0.5)] pt-7 pb-[21px] px-7">
              <span className="text-gray-950 text-[10.5px] font-medium items-center bg-[oklch(0.95_0.0058_264.53)] box-border gap-x-[3.5px] flex shrink-0 justify-center leading-[14px] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[3.5px] text-nowrap w-fit border overflow-hidden mb-3.5 px-[7px] py-[1.75px] rounded-[6.75px] border-solid border-transparent">{blogData.featuredPost.category}</span>
              <h3 className="text-[oklch(0.21_0.034_264.665)] text-[26.25px] font-bold box-border leading-[31.5px] outline-[oklab(0.708_0_0_/_0.5)] mb-3.5">{blogData.featuredPost.title}</h3>
              <p className="text-[oklch(0.446_0.03_256.802)] text-[15.75px] box-border leading-[24.5px] outline-[oklab(0.708_0_0_/_0.5)] mb-[21px]">{blogData.featuredPost.excerpt}</p>
              <div className="text-[oklch(0.551_0.027_264.364)] text-[12.25px] items-center box-border flex leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] mb-[21px]">
                <div className="items-center box-border flex outline-[oklab(0.708_0_0_/_0.5)] mr-3.5">
                  <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-24.svg" alt="Icon" className="box-border h-3.5 outline-[oklab(0.708_0_0_/_0.5)] w-3.5 mr-[7px]" />
                  <span className="box-border block outline-[oklab(0.708_0_0_/_0.5)]">{blogData.featuredPost.author}</span>
                </div>
                <div className="items-center box-border flex outline-[oklab(0.708_0_0_/_0.5)] mr-3.5">
                  <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-25.svg" alt="Icon" className="box-border h-3.5 outline-[oklab(0.708_0_0_/_0.5)] w-3.5 mr-[7px]" />
                  <span className="box-border block outline-[oklab(0.708_0_0_/_0.5)]">{blogData.featuredPost.date}</span>
                </div>
                <div className="items-center box-border flex outline-[oklab(0.708_0_0_/_0.5)]">
                  <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-26.svg" alt="Icon" className="box-border h-3.5 outline-[oklab(0.708_0_0_/_0.5)] w-3.5 mr-[7px]" />
                  <span className="box-border block outline-[oklab(0.708_0_0_/_0.5)]">{blogData.featuredPost.readTime}</span>
                </div>
              </div>
              <button className="text-[oklch(1_0_0)] text-[12.25px] font-medium items-center bg-[oklch(0.546_0.245_262.881)] gap-x-[7px] flex shrink-0 h-[31.5px] justify-center leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[7px] text-center text-nowrap w-fit px-[10.5px] py-[7px] rounded-[6.75px]">
                Read Full Article
                <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-27.svg" alt="Icon" className="box-border shrink-0 h-3.5 outline-[oklab(0.708_0_0_/_0.5)] text-nowrap w-3.5 ml-[7px]" />
              </button>
            </div>
          </div>
        </div>
        <div className="box-border gap-x-7 grid grid-cols-none outline-[oklab(0.708_0_0_/_0.5)] gap-y-7 mb-[42px] md:grid-cols-[repeat(3,minmax(0px,1fr))]">
          {blogData.posts.map((post) => (
            <div key={post.id} className="bg-white box-border gap-x-[21px] flex flex-col outline-[oklab(0.708_0_0_/_0.5)] gap-y-[21px] border overflow-hidden rounded-[12.75px] border-solid border-black/10">
              <div className="relative box-border outline-[oklab(0.708_0_0_/_0.5)] overflow-hidden">
                <img src={post.image} alt={post.title} className="box-border h-[168px] max-w-full object-cover outline-[oklab(0.708_0_0_/_0.5)] w-full" />
                <span className="absolute text-gray-950 text-[10.5px] font-medium items-center bg-[oklch(0.95_0.0058_264.53)] box-border gap-x-[3.5px] flex shrink-0 justify-center leading-[14px] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[3.5px] text-nowrap w-fit border overflow-hidden px-[7px] py-[1.75px] rounded-[6.75px] border-solid border-transparent left-3.5 top-3.5">{post.category}</span>
              </div>
              <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] p-[21px]">
                <h3 className="text-[oklch(0.21_0.034_264.665)] text-[15.75px] font-semibold box-border leading-[24.5px] outline-[oklab(0.708_0_0_/_0.5)] mb-[10.5px]">{post.title}</h3>
                <p className="text-[oklch(0.446_0.03_256.802)] box-border outline-[oklab(0.708_0_0_/_0.5)] mb-3.5">{post.excerpt}</p>
                <div className="text-[oklch(0.551_0.027_264.364)] text-[12.25px] items-center box-border flex justify-between leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] mb-3.5">
                  <div className="items-center box-border flex outline-[oklab(0.708_0_0_/_0.5)]">
                    <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-24.svg" alt="Icon" className="box-border h-3.5 outline-[oklab(0.708_0_0_/_0.5)] w-3.5 mr-[7px]" />
                    <span className="box-border block outline-[oklab(0.708_0_0_/_0.5)]">{post.author}</span>
                  </div>
                  <div className="items-center box-border flex outline-[oklab(0.708_0_0_/_0.5)]">
                    <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-26.svg" alt="Icon" className="box-border h-3.5 outline-[oklab(0.708_0_0_/_0.5)] w-3.5 mr-[7px]" />
                    <span className="box-border block outline-[oklab(0.708_0_0_/_0.5)]">{post.readTime}</span>
                  </div>
                </div>
                <div className="items-center box-border flex justify-between outline-[oklab(0.708_0_0_/_0.5)]">
                  <span className="text-[oklch(0.551_0.027_264.364)] text-[12.25px] box-border block leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)]">{post.date}</span>
                  <button className="text-[oklch(0.546_0.245_262.881)] text-[12.25px] font-medium items-center bg-transparent gap-x-[5.25px] flex shrink-0 justify-center leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[5.25px] text-center text-nowrap px-[8.75px] py-0 rounded-[6.75px]">
                    Read More
                    <img src="https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-28.svg" alt="Icon" className="box-border shrink-0 h-3.5 outline-[oklab(0.708_0_0_/_0.5)] text-nowrap w-3.5 ml-[3.5px]" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] text-center">
          <button className="text-[oklch(0.546_0.245_262.881)] text-[12.25px] font-medium items-center bg-white gap-x-[7px] inline-flex shrink-0 h-[35px] justify-center leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[7px] text-nowrap border px-[21px] py-0 rounded-[6.75px] border-solid border-[oklch(0.546_0.245_262.881)]">Load More Articles</button>
        </div>
        <div className="bg-[oklch(0.97_0.014_254.604)] box-border gap-x-[21px] flex flex-col outline-[oklab(0.708_0_0_/_0.5)] gap-y-[21px] border mt-14 rounded-[12.75px] border-solid border-[oklch(0.882_0.059_254.128)]">
          <div className="box-border outline-[oklab(0.708_0_0_/_0.5)] text-center pt-7 pb-[21px] px-7">
            <h3 className="text-[oklch(0.379_0.146_265.522)] text-[21px] font-bold box-border leading-7 outline-[oklab(0.708_0_0_/_0.5)] mb-3.5">Stay Updated with Our Latest Insights</h3>
            <p className="text-[oklch(0.424_0.199_265.638)] box-border max-w-[588px] outline-[oklab(0.708_0_0_/_0.5)] mb-[21px] mx-auto">
              Subscribe to our newsletter and get the latest articles on AI, automation, 
              and digital transformation delivered directly to your inbox.
            </p>
            <div className="box-border gap-x-3.5 flex flex-col max-w-[392px] outline-[oklab(0.708_0_0_/_0.5)] gap-y-3.5 mx-auto md:flex-row">
              <input type="email" placeholder="Enter your email address" className="bg-transparent box-border block basis-[0%] grow outline-[oklab(0.708_0_0_/_0.5)] text-start border px-3.5 py-[7px] rounded-[6.75px] border-solid border-[oklch(0.809_0.105_251.813)]" />
              <button className="text-[oklch(1_0_0)] text-[12.25px] font-medium items-center bg-[oklch(0.546_0.245_262.881)] gap-x-[7px] flex shrink-0 h-[31.5px] justify-center leading-[17.5px] outline-[oklab(0.708_0_0_/_0.5)] gap-y-[7px] text-nowrap px-3.5 py-[7px] rounded-[6.75px]">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
