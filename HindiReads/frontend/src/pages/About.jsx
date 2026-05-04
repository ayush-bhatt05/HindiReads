import React from 'react';
import { FiBookOpen, FiDatabase, FiShield } from 'react-icons/fi';

const About = () => {
  return (
    <section className="py-10">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="section-kicker">About HindiReads</p>
          <h1 className="section-title mt-2">A modern Hindi-first bookstore.</h1>
          <p className="section-copy mt-4">
            HindiReads focuses on a fully dynamic book catalogue where readers can browse without friction, then login when they want to save favourites, add to cart or buy.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { icon: FiBookOpen, title: 'Hindi catalogue', text: '160 seeded books across 8 genres.' },
            { icon: FiDatabase, title: 'MongoDB data', text: 'Books, prices and orders use backend APIs.' },
            { icon: FiShield, title: 'Protected actions', text: 'Cart, favourites and checkout require login.' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="interactive-card p-5">
                <Icon className="text-2xl text-primary" />
                <h3 className="mt-4 font-black text-ink dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
