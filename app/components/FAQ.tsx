'use client';
import React from 'react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="flex flex-col w-full max-md:max-w-full">
      <div className="w-full border border-white border-solid min-h-[1px] max-md:max-w-full" />
      <div className="flex flex-col pl-1.5 mt-6 w-full max-md:max-w-full">
        <div className="flex flex-wrap justify-between items-start w-full text-xl font-semibold max-md:max-w-full">
          <div className="flex-1 shrink basis-0 max-md:max-w-full">{question}</div>
          <button onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen}>
            <img loading="lazy" src={isOpen ? "https://cdn.builder.io/api/v1/image/assets/TEMP/1d94bedd14e1eac87ae0324511be85c37bd7ed6ec450103714e2b5a7c135729b?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf" : "https://cdn.builder.io/api/v1/image/assets/TEMP/289348de81da11e592fbcf50059624034e2dda849ad85c5387ee658aeb8a608b?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf"} className="object-contain shrink-0 w-6 aspect-square" alt={isOpen ? "Collapse" : "Expand"} />
          </button>
        </div>
        {isOpen && (
          <div className="flex-1 shrink gap-2.5 self-stretch mt-4 w-full text-base tracking-wide leading-6 max-md:max-w-full">
            {answer}
          </div>
        )}
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqItems: FAQItemProps[] = [
    {
      question: "How do I chat with the AI bot?",
      answer: "It's simple! Just click on the chat icon at the bottom of the screen to start. Our AI loan advisor is ready to assist you in comparing and customizing home loan options that fit your needs. Type in your questions or loan preferences, and the AI will guide you through the process."
    },
    {
      question: "Is there a limit to the number of conversations I can have with the AI?",
      answer: "No, there is no limit to the number of conversations you can have with our AI advisor. Feel free to use it as much as you need to find the perfect loan for you."
    },
    {
      question: "Why do I need to log in to use the AI chat feature?",
      answer: "Logging in allows us to provide you with personalized recommendations based on your profile and preferences. It also helps us maintain the security and privacy of your information."
    }
  ];

  return (
    <section className="flex overflow-hidden z-0 flex-col items-center px-64 py-24 w-full bg-indigo-950 max-md:px-5 max-md:max-w-full">
      <div className="flex flex-col justify-center max-w-full w-[515px]">
        <div className="flex gap-2.5 justify-center items-center self-center px-4 py-1.5 text-sm tracking-wide leading-none rounded-xl">
          <span className="self-stretch my-auto bg-clip-text">Frequently Asked Questions</span>
        </div>
        <h2 className="mt-5 text-4xl font-semibold text-center text-white capitalize leading-[60px] tracking-[2px] max-md:max-w-full">
          Trusted by the world's best companies
        </h2>
      </div>
      <div className="flex flex-col mt-11 max-w-full text-white w-[920px] max-md:mt-10">
        {faqItems.map((item, index) => (
          <FAQItem key={index} {...item} />
        ))}
        <div className="mt-6 w-full border border-white border-solid min-h-[1px] max-md:max-w-full" />
      </div>
    </section>
  );
};

export default FAQ;