import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="flex overflow-hidden z-0 flex-col items-center p-20 w-full text-center text-white bg-indigo-950 max-md:px-5 max-md:max-w-full">
      <div className="flex flex-col items-center max-w-full text-base tracking-wide w-[430px]">
        <img src="/logo.svg"className="object-contain max-w-full aspect-[2.35] w-[120px]" alt="FinanceSmith logo" />
        <nav className="flex gap-6 justify-center items-center mt-6">
          <a href="#chat-robot" className="flex gap-3 items-center self-stretch my-auto w-[86px]">Chat Robot</a>
          <a href="#testimonials" className="flex gap-3 items-center self-stretch my-auto whitespace-nowrap w-[94px]">Testimonials</a>
          <a href="#product-features" className="flex gap-3 items-center self-stretch my-auto w-[130px]">Product Features</a>
        </nav>
      </div>
      <div className="flex flex-col mt-12 max-w-full text-sm tracking-wide leading-5 w-[1280px] max-md:mt-10">
        <div className="w-full border border-white border-solid min-h-[1px] max-md:max-w-full" />
        <div className="mt-8 max-md:max-w-full">
          © 2024 Finance Smith. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;