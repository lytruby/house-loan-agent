import React, { useState } from 'react';

interface FeatureProps {
  icon: string;
  title: string;
  description?: string;
}

// 
const Feature: React.FC<FeatureProps> = ({ icon, title, description }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    (
      <div className={
        `flex overflow-hidden flex-wrap gap-5 p-5 w-full rounded-2xl border-solid bg-opacity-10 border-stone-300 border-opacity-20 max-md:max-w-full ${
          isHovered ? "border bg-gray-100 " : ""
        }`
      }
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex flex-col justify-center self-start w-[35px]">
          <img loading="lazy" src={icon} className="object-contain rounded-md aspect-square w-[35px]" alt="" />
        </div>
        <div className="flex flex-col flex-1 shrink basis-0 min-w-[240px] max-md:max-w-full">
          <h3 className="text-2xl font-medium leading-snug text-white max-md:max-w-full">{title}</h3>
          {description && (
            <p className="mt-4 text-sm tracking-wide leading-5 text-fuchsia-50 max-md:max-w-full">{description}</p>
          )}
        </div>
      </div>
    )
  )
};

const ProductFeatures: React.FC = () => {
  const features: FeatureProps[] = [
    {
      icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/4434891ce698329f77a79e342f502bbbd96f10ca091aa1b8ad0d17ccb892a20b?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf",
      title: "Expert Guidance You Can Trust",
      description: "Founded by experts in tech, real estate, and finance, we cater to Singapore's unique housing needs."
    },
    { icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/9a4eb179b424a45d96043c89556c60648b13739325fd8dd497b0f597a12bc14b?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf", title: "Personalized Solutions for Your Unique Needs" },
    { icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/a9f0aaca1edb1a99a12515fda45237b5f03ee59e35b8845a2b5722002256a6a1?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf", title: "Transparency and Integrity at Every Step" },
    { icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/c5da082a2ab9cedfb8c5749f9fde4f4b12bcec301f522ce2fe8bb682cc472957?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf", title: "Comprehensive Comparison, Simplified" },
    { icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/a885dc274f69a531e7a38dc39a0aaa67467219282ef043da16e0089e9f4018b1?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf", title: "Support from Start to Finish" }
  ];

  return (
    <section className="flex overflow-hidden z-0 flex-col px-16 pt-28 pb-48 w-full bg-indigo-950 max-md:px-5 max-md:py-24 max-md:max-w-full">
      <div className="flex flex-col max-md:max-w-full w-[1312px] mx-auto">
        <div className="flex gap-2.5 justify-center items-center self-start px-4 py-1.5 text-sm tracking-wide leading-none rounded-xl">
          <span className="self-stretch my-auto bg-clip-text">Product Features</span>
        </div>
        <h2 className="mt-5 text-4xl font-semibold text-white capitalize leading-[60px] tracking-[2px] max-md:max-w-full">
          Personalized, Transparent, and Expert-Driven Loan Solutions at Your Fingertips
        </h2>
      </div>
      <div className="flex flex-wrap gap-10 justify-center items-start mt-14 mb-0 max-md:mt-10 max-md:mb-2.5 max-md:max-w-full">
        <img loading="lazy" src="https://cdn.builder.io/api/v1/image/assets/TEMP/a0402b2c5fe9f4d013a642142bf61df1d91d91c06089442bd6d5cb61d14aca12?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf" className="object-contain aspect-[1.16] min-w-[240px] w-[608px] max-md:max-w-full mr-[110px]" alt="Product features illustration" />
        <div className="flex flex-col min-w-[240px] w-[559px] max-md:max-w-full">
          {features.map((feature, index) => (
            <Feature key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductFeatures;