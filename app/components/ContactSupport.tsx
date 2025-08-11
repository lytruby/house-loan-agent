import React from 'react';

interface ContactSupportProps {
  onContactNow: () => void;
}

const ContactSupport: React.FC<ContactSupportProps> = ({ onContactNow }) => {
  return (
    <section className="flex overflow-hidden z-0 flex-col justify-center py-20 text-center bg-indigo-950 max-md:px-5 max-md:py-24 max-md:max-w-full  w-[1312px] mx-auto">
      <div className="flex overflow-hidden flex-col items-center pt-3 pb-3 mb-0 rounded-2xl border border-solid bg-gray-100 bg-opacity-20 border-purple-200 border-opacity-10 max-md:px-5 max-md:mb-2.5 max-md:max-w-full">
        <div className="flex flex-col justify-center py-24 max-w-full rounded-full border-solid bg-slate-500 bg-opacity-10 border-[1.5px] border-red-100 border-opacity-10 w-[648px] max-md:pt-24">
          <div className="flex flex-col max-md:max-w-full">
            <div className="flex flex-col w-full max-md:max-w-full">
              <h2 className="text-4xl font-semibold text-white capitalize leading-[60px] tracking-[2px] max-md:max-w-full">
                Need Help? <br /> Contact Our Support Team
              </h2>
              <p className="self-center mt-5 text-base tracking-wide leading-6 text-white w-[486px] max-md:max-w-full">
                For any further information or assistance, click here to contact a customer service representative on WhatsApp.
              </p>
            </div>
            <button onClick={onContactNow} className="btn-main-theme flex overflow-hidden flex-col justify-center self-center mt-10 max-w-full text-base font-medium text-white rounded-2xl min-h-[40px] w-[242px]">
              <span className="flex-1 gap-2 self-stretch px-6 py-2.5 size-full max-md:px-5">Contact Now on WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSupport;