'use client';

const steps = [
  {
    number: '01',
    title: 'Enter Your Topic',
    description: 'Type any topic you want to create a quiz about. Our AI understands any subject.',
  },
  {
    number: '02',
    title: 'AI Generates Quiz',
    description: 'GPT-4o-mini creates engaging questions with multiple choice answers and explanations.',
  },
  {
    number: '03',
    title: 'Share & Capture Leads',
    description: 'Embed on your site, share results, and capture emails to grow your audience.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Create your first AI-powered quiz in three simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white rounded-2xl p-8 border border-gray-100">
                <span className="text-5xl font-bold text-indigo-100">
                  {step.number}
                </span>
                <h3 className="text-xl font-semibold text-gray-900 mt-4 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}