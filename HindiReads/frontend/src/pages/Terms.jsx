import React from 'react';

const sections = [
  ['Acceptance of Terms', 'By using HindiReads, you agree to follow these service terms and responsible usage rules.'],
  ['Use of Services', 'Visitors may browse freely. Cart, favourites, checkout and order history require login or signup.'],
  ['Orders and Delivery', 'Orders are stored dynamically and fulfilled through cash on delivery unless another method is added later.'],
  ['Content and Catalogue', 'Book information, prices and availability may change as the MongoDB catalogue is updated.'],
  ['Limitation of Liability', 'We work to keep information accurate, but availability and delivery timelines may vary.'],
];

const Terms = () => {
  return (
    <section className="py-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <p className="section-kicker">Policy</p>
          <h1 className="section-title mt-2">Terms of Service</h1>
        </div>
        <div className="premium-panel space-y-5 p-6 md:p-8">
          {sections.map(([title, text], index) => (
            <section key={title} className="hover-lift rounded-2xl border border-slate-200 p-5 dark:border-white/10">
              <h2 className="text-xl font-black text-ink dark:text-white">{index + 1}. {title}</h2>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{text}</p>
            </section>
          ))}
          <p className="border-t border-slate-200 pt-5 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Terms;
