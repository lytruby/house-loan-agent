import React from 'react';

interface FeatureProps {
  icon: string;
  title: string;
  description: string;
}

const Feature: React.FC<FeatureProps> = ({ icon, title, description }) => (
  <div className="flex flex-col self-stretch my-auto min-w-[240px] w-[424px] max-md:max-w-full">
    <img loading="lazy" src={icon} className="object-contain rounded-md aspect-square w-[35px]" alt="" />
    <div className="flex flex-col mt-4 w-full max-md:max-w-full">
      <h3 className="text-xl font-semibold text-white max-md:max-w-full">{title}</h3>
      <p className="mt-4 text-sm tracking-wide leading-5 text-zinc-200 max-md:max-w-full">{description}</p>
    </div>
  </div>
);

const AboutUs: React.FC = () => {
  const features: FeatureProps[] = [
    {
      icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/c103c4a528a0a20b3711cc06ed5d39c13d336f82e2184f88c39e73bf5c3707de?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf",
      title: "Start in Singapore and built for Singapore",
      description: "Founded by experts in tech, real estate, and finance, we cater to Singapore's unique housing needs."
    },
    {
      icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/030b204638635009c0871326d321c7ad7eedc957a2aaa598728801d1153bb0cb?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf",
      title: "Make the loan be transparent and effortless",
      description: "Founded by experts in tech, real estate, and finance, we cater to Singapore's unique housing needs."
    },
    {
      icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/f5ba311aa517ab2a40f4a574006bcb73f78f0689a9e2182a89ae5fd7a1a56599?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf",
      title: "Innovation Driven",
      description: "Innovation drives everything we do to meet your home loan needs"
    }
  ];

  return (
    <section className="flex overflow-hidden z-0 flex-col px-16 py-32 w-full bg-indigo-950 max-md:px-5 max-md:py-24 max-md:max-w-full">
      <div className="flex flex-col max-md:max-w-full w-[1312px] mx-auto">
        <div className="flex gap-2.5 justify-center items-center self-start px-4 py-1.5 text-sm tracking-wide leading-none rounded-xl">
          <span className="self-stretch my-auto bg-clip-text">About Us</span>
        </div>
        <h2 className="mt-5 text-4xl font-semibold text-white capitalize leading-[60px] tracking-[2px] max-md:max-w-full">
          Effortless Home Loans, Tailored for Singapore's Unique Housing Market
        </h2>
      </div>
      <div className="flex flex-wrap gap-5 justify-center items-center mt-16 w-full min-h-[137px] max-md:mt-10 max-md:max-w-full">
        {features.map((feature, index) => (
          <Feature key={index} {...feature} />
        ))}
      </div>
    </section>
  );
};

export default AboutUs;