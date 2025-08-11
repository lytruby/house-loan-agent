'use client';
import React from 'react';

interface HeroProps {
  onChatNow: () => void;
}

const Hero: React.FC<HeroProps> = ({ onChatNow }) => {
  return (
    <section className="flex overflow-hidden flex-col w-full text-center bg-indigo-950 max-md:max-w-full"
    style={{
      backgroundRepeat: 'no-repeat',
      backgroundSize: '100% 100%',
      backgroundPosition: 'center',
      backgroundImage: `url('https://cdn.builder.io/api/v1/image/assets/TEMP/5b109ea8b142776cf88d6b5cf7cacd9301460c91708cb3aefde6f38bc551916f?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf')`
    }}
    >
      <div className="flex relative flex-col items-center px-20 pt-56 w-full min-h-[1000px] pb-[506px] max-md:px-5 max-md:py-24 max-md:max-w-full">
        <div className="flex relative flex-col justify-center mb-0 max-w-full w-[713px] max-md:mb-2.5">
          <div className="flex flex-col justify-center w-full text-white max-md:max-w-full">
            <h1 className="text-6xl font-bold leading-[72px] max-md:max-w-full max-md:text-4xl max-md:leading-[53px] capitalize">
              Unlock your best home loan effortlessly.
            </h1>
            <p className="mt-2.5 text-xl tracking-wide leading-8 max-md:max-w-full">
              Chat with our AI loan advisor to easily compare and customize home loan terms that fit your needs, with full transparency.
            </p>
          </div>
          <button onClick={onChatNow} className="btn-main-theme flex overflow-hidden flex-col justify-center self-center mt-5 max-w-full text-base font-medium text-white rounded-2xl min-h-[40px] w-[119px]">
            <span className="flex-1 gap-2 self-stretch px-6 py-2.5 size-full max-md:px-5">Chat Now</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;