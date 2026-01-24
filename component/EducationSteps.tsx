import React from "react";

const steps = [
  {
    title: "Upload Course Data",
    desc: "Import programs, fees, and eligibility criteria",
    icon: "📊",
  },
  {
    title: "Customize Scripts",
    desc: "Train AI with your institution's unique tone",
    icon: "⚙️",
  },
  {
    title: "Connect Systems",
    desc: "Integrate with CRM and admission portal",
    icon: "🚀",
  },
  {
    title: "Start Converting",
    desc: "Handle thousands of inquiries simultaneously",
    icon: "📈",
  },
];

const ProcessTimeline = () => {
  return (
    <section className="py-15 bg-white">
      <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-4xl font-bold text-gray-900 mb-4">
              Launch in <span className="text-[#4591ce]">30 Minutes</span>
            </h2>
            <p className="text-xl text-gray-600">
              Get ready for admission season faster than ever
            </p>
          </div>
        {/* Timeline wrapper */}
        <div className="flex flex-col md:flex-row items-center md:justify-center gap-10 relative">

          {/* START */}
          <div className="hidden md:flex items-center">
            <span className="vertical-label">START</span>
          </div>

          {steps.map((step, i) => (
            <div
              key={i}
              className="relative w-full md:w-[260px] flex md:block"
            >
              {/* Card */}
              <div className="process-card text-center px-6 py-8 md:py-10 w-full">
                <div className="text-3xl mb-4">{step.icon}</div>

                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>

                <p className="text-sm text-gray-700 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              {/* Connector (desktop only) */}
              {i !== steps.length - 1 && (
                <span className="connector-dot hidden md:block"></span>
              )}
            </div>
          ))}

          {/* END */}
          <div className="hidden md:flex items-center">
            <span className="vertical-label">END</span>
          </div>
        </div>
      </div>

      {/* CSS */}
      <style>{`
        .process-card {
          border: 4px solid #4f83cc;
          border-radius: 48px;
          background: #ffffff;
        }

        .connector-dot {
          position: absolute;
          right: -18px;
          top: 50%;
          transform: translateY(-50%);
          width: 14px;
          height: 14px;
          background: #facc15;
          border: 4px solid #4f83cc;
          border-radius: 9999px;
          z-index: 10;
        }

        .vertical-label {
          writing-mode: vertical-rl;
          text-orientation: mixed;
          border: 2px solid #4f83cc;
          color: #4f83cc;
          font-weight: 700;
          font-size: 12px;
          padding: 10px 6px;
          border-radius: 9999px;
        }
      `}</style>
    </section>
  );
};

export default ProcessTimeline;
