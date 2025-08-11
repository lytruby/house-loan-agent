import React from 'react';

const Partners: React.FC = () => {
  const partnerLogos = [
    "https://cdn.builder.io/api/v1/image/assets/TEMP/52e3927ff668f2b80b677ad9f4d9749b355aae0dbcfd733270343001c5e53ac4?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf",
    "https://cdn.builder.io/api/v1/image/assets/TEMP/60f6916818753d680965bb49a104c5d5079d01abab6e588c8bca5fd896c5f16c?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf",
    "https://cdn.builder.io/api/v1/image/assets/TEMP/f74782609c03cdcb6b4071f39b8d6adb542ab938f80981eb673fdce4e115c1d5?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf",
    "https://cdn.builder.io/api/v1/image/assets/TEMP/846708c924c3f8720a92053375c6aa2eb0966dc53b93e1cfb6b791261e5089df?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf",
    "https://cdn.builder.io/api/v1/image/assets/TEMP/f65c53cbd18bb924083aafd53f36697df02073d5fa846f3f80962c95fc64a8c1?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf",
    "https://cdn.builder.io/api/v1/image/assets/TEMP/741e63b8397b5f3a96827c08f9d261e9f38f8d226e472b76f67e797c2271f5c2?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf",
    "https://cdn.builder.io/api/v1/image/assets/TEMP/3f7bbdda3511aa810a7cd7e73c2abdac36061f8dc7b6aaaecb82ca731b0460bf?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf",
    "https://cdn.builder.io/api/v1/image/assets/TEMP/d7bccdafc21f8a6f9a820c3657cff820e0d3ac1df5548080b7d53f996fb6cfa7?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf"
  ];

  return (
    <section className="flex overflow-hidden z-0 flex-col justify-center px-16 py-28 w-full bg-indigo-950 max-md:px-5 max-md:pb-24 max-md:max-w-full">
      <div className="flex flex-wrap gap-10 justify-between items-start mb-0 max-md:mb-2.5 max-md:max-w-full w-[1312px] mx-auto">
        <div className="flex flex-col min-w-[240px] w-[461px] max-md:max-w-full">
          <div className="flex gap-2.5 justify-center items-center self-start px-4 py-1.5 text-sm tracking-wide leading-none rounded-xl">
            <span className="self-stretch my-auto bg-clip-text">Our Partner</span>
          </div>
          <h2 className="mt-5 text-4xl font-semibold text-white capitalize leading-[60px] tracking-[2px] max-md:max-w-full">
            Trusted by the world's best companies
          </h2>
        </div>
        <div className="flex flex-col min-w-[240px] w-[727px] max-md:max-w-full">
          <div className="flex flex-wrap gap-4 items-center w-full max-md:max-w-full">
            {partnerLogos.slice(0, 4).map((logo, index) => (
              <div key={index} className="flex overflow-hidden flex-col grow shrink justify-center self-stretch px-2 py-3 my-auto bg-gray-200 rounded-xl w-[135px]">
                <img loading="lazy" src={logo} className="object-contain aspect-[3.32] w-[153px]" alt={`Partner logo ${index + 1}`} />
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 items-center mt-4 w-full max-md:max-w-full">
            {partnerLogos.slice(4).map((logo, index) => (
              <div key={index + 4} className="flex overflow-hidden flex-col grow shrink justify-center self-stretch px-2 py-3 my-auto bg-gray-200 rounded-xl w-[135px]">
                <img loading="lazy" src={logo} className="object-contain aspect-[3.32] w-[153px]" alt={`Partner logo ${index + 5}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;