import React from 'react';
import { FiBookOpen, FiLock, FiTruck } from 'react-icons/fi';

const services = [
  { title: 'Curated Hindi Collection', text: 'Browse Hindi books across business, fiction, horror, adventure, romance, science, self-help and biography.', icon: FiBookOpen },
  { title: 'Login-Protected Actions', text: 'Visitors can explore freely, but cart, favourites and checkout require login or signup.', icon: FiLock },
  { title: 'Smooth Delivery Flow', text: 'Cash-on-delivery checkout collects clean order details and stores orders dynamically.', icon: FiTruck },
];

const Services = () => {
  return (
    <section className="py-10">
      <div className="mb-8 text-center">
        <p className="section-kicker">Experience</p>
        <h1 className="section-title mt-2">Our Services</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <article key={service.title} className="interactive-card p-7 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-primary dark:bg-blue-400/10 dark:text-blue-200">
                <Icon />
              </div>
              <h3 className="text-xl font-black text-ink dark:text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{service.text}</p>
            </article>
          )
        })}
      </div>
    </section>
  );
};

export default Services;
