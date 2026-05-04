import React from 'react';

const sections = [
  ['Information We Collect', 'We collect details provided during registration, checkout, newsletter signup and support requests.'],
  ['How We Use Information', 'We use your information to manage orders, improve recommendations, protect account actions and send useful updates.'],
  ['Cookies and Tracking', 'Local browser storage may keep theme, cart and session preferences for a smoother experience.'],
  ['Data Sharing', 'We do not sell personal information. Delivery or support partners may receive only what is needed for service.'],
  ['Your Rights', 'You can request access, correction or deletion of personal information by contacting support.'],
];

const Privacy = () => {
  return (
    <section className="py-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <p className="section-kicker">Policy</p>
          <h1 className="section-title mt-2">Privacy Policy</h1>
        </div>
        <div className="premium-panel space-y-5 p-6 md:p-8">
          {sections.map(([title, text], index) => (
            <section key={title} className="hover-lift rounded-2xl border border-slate-200 p-5 dark:border-white/10">
              <h2 className="text-xl font-black text-ink dark:text-white">{index + 1}. {title}</h2>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{text}</p>
            </section>
          ))}
          <p className="border-t border-slate-200 pt-5 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">
            Last updated: {new Date().toLocaleDateString()} · Questions? Contact hello@hindireads.com
          </p>
        </div>
      </div>
    </section>
  );
};

export default Privacy;
