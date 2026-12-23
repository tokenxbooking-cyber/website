import React from 'react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Choose a Venue & Counter',
      description:
        'Browse nearby clinics, hospitals, diagnostic labs, and salons to inspect live serving numbers and estimated wait times before stepping out.',
    },
    {
      number: '02',
      title: 'Pay ₹20 via UPI',
      description:
        'Confirm your spot instantly with GPay, PhonePe, Paytm, or any UPI ID. Your sequential digital token code is issued immediately with zero extra charge.',
    },
    {
      number: '03',
      title: 'Arrive Right on Time',
      description:
        'Watch your live queue position drop from home or the car. Walk straight to the counter when your token is called and skip crowded waiting rooms.',
    },
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            How TokenX Works
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Three straightforward steps replace crowded waiting rooms with predictable arrival times.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-slate-200">
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col">
              <span className="font-mono text-sm font-semibold text-[#0B63F6] tabular-nums">
                {step.number}
              </span>
              <h3 className="mt-2 text-xl font-bold text-slate-900 tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Full-fidelity showcase of the uploaded TokenX feature graphic */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="rounded-2xl overflow-hidden bg-[#020924] shadow-[0_18px_48px_-20px_rgba(4,17,59,0.5)] aspect-[1024/500]">
              <img
                src="/assets/aistudio/feature-graphic-1024x500_f85354fa.png"
                alt="TokenX feature overview showing live queue token TK-007 for City Care Clinic, ₹20 token fee, live queue tracker, and UPI instant pay"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
              Built for everyday queues across India
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
              Whether it is a morning OPD check-in, a fasting blood panel, or a weekend haircut,
              TokenX keeps the line moving transparently with instant UPI confirmation.
            </p>
            <dl className="mt-6 space-y-3 text-sm border-t border-slate-200 pt-5">
              <div className="flex items-center justify-between">
                <dt className="text-slate-500">Standard Token Fee</dt>
                <dd className="font-mono font-semibold text-slate-900 tabular-nums">₹20 flat</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-500">Supported Payments</dt>
                <dd className="font-medium text-slate-900">GPay · PhonePe · Paytm · UPI</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-500">Platform Convenience Fee</dt>
                <dd className="font-mono font-semibold text-emerald-700 tabular-nums">₹0</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
