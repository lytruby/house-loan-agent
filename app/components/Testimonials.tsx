import React from 'react';

interface TestimonialProps {
  content: string;
  name: string;
  title: string;
}

const Testimonial: React.FC<TestimonialProps> = ({ content, name, title }) => (
  <div className="flex overflow-hidden gap-2.5 items-center self-stretch px-7 py-11 my-auto rounded-xl border border-solid bg-gray-100 bg-opacity-10 border-fuchsia-50 border-opacity-20 min-h-[354px] min-w-[240px] w-[304px] max-md:px-5">
    <div className="flex flex-col self-stretch my-auto min-w-[240px] w-[252px]">
      <div className="flex gap-1 items-center self-center">
        {[...Array(5)].map((_, i) => (
          <img key={i} loading="lazy" src="https://cdn.builder.io/api/v1/image/assets/TEMP/5343497bceac87ba91349e442a28640dcd3053ba55aebe69399faa280f7e7960?placeholderIfAbsent=true&apiKey=3cc998afd2c94c68957123c891b07bdf" className="object-contain shrink-0 self-stretch my-auto w-5 aspect-[1.05]" alt="" />
        ))}
      </div>
      <div className="flex flex-col mt-6 w-full text-center">
        <p className="text-base tracking-wide leading-6 text-white">{content}</p>
        <div className="flex flex-col items-center self-center mt-6 text-fuchsia-50">
          <div className="text-2xl font-medium leading-snug">{name}</div>
          <div className="text-base tracking-wide">{title}</div>
        </div>
      </div>
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  const testimonials: TestimonialProps[] = [
    {
      content: "Financesmith made the home loan process so much simpler. The AI recommendations were spot on, and I felt confident knowing I was getting the best deal without any hassle.",
      name: "Jessica Tan",
      title: "HDB Homeowner"
    },
    {
      content: "As a first-time buyer, I was overwhelmed by the options out there. Financesmith broke everything down clearly and helped me find the right loan that suited my budget and needs.",
      name: "Mark Lee",
      title: "First-time Condo Buyer"
    },
    {
      content: "The transparency and ease of use were impressive. I appreciated how Financesmith provided tailored options and even helped me negotiate better terms with the bank.",
      name: "Rachel Lim",
      title: "Investment Property Owner"
    },
    {
      content: "I never realised securing a loan could be this easy. The AI advisor saved me so much time and effort, and I ended up with a loan that was perfect for my situation.",
      name: "David Ng",
      title: "Refinance"
    }
  ];

  return (
    <section className="flex overflow-hidden z-0 flex-col items-center px-20 py-20 w-full bg-indigo-950 max-w-[1439px] max-md:px-5 max-md:max-w-full mx-auto">
      <div className="flex flex-col justify-center max-w-full w-[751px]">
        <div className="flex gap-2.5 justify-center items-center self-center px-4 py-1.5 text-sm tracking-wide leading-none whitespace-nowrap rounded-xl">
          <span className="self-stretch my-auto bg-clip-text">Testimonials</span>
        </div>
        <h2 className="mt-5 text-4xl font-semibold text-center text-white capitalize leading-[60px] tracking-[2px] max-md:max-w-full">
          See How Finance Smith Simplified the Home Loan Process
        </h2>
      </div>
      <div className="flex flex-wrap gap-5 justify-between items-center mt-12 w-full max-w-[1279px] max-md:mt-10 max-md:max-w-full">
        {testimonials.map((testimonial, index) => (
          <Testimonial key={index} {...testimonial} />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;