'use client';
import React from 'react';
interface HeaderProps {
  onChatNow: () => void;
}

const Header: React.FC<HeaderProps> = ({ onChatNow }) => {
  return (
    <header className="flex absolute top-0 right-0 z-1 flex-col px-16 pt-10 text-base font-medium text-center text-white h-[120px] w-[1440px] max-md:px-5 max-md:max-w-full"
      style={{
        left: '50%',
        marginLeft: '-770px',
        zIndex: 3
      }}
    >
      <div className="flex flex-wrap gap-10 justify-between items-center max-md:max-w-full w-[1440px] mx-auto">
        <img src="/logo-h.svg" className="object-contain shrink-0 self-stretch my-auto aspect-[2.35] w-[120px]" alt="FinanceSmith logo" />
        <button onClick={onChatNow} className="flex overflow-hidden flex-col justify-center self-stretch my-auto rounded-2xl border border-white border-solid min-h-[40px] w-[119px]">
          <span className="flex-1 gap-2 self-stretch py-2.5 size-full max-md:px-5">Chat Now</span>
        </button>
      </div>
    </header>
  );
};

export default Header;