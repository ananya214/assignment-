"use client";

export default function PreApprovalSteps() {
  const steps = [
    {
      number: "1",
      title: "Submit Your Application",
      info: "Provide your personal and financial information to start the pre-approval process.",
    },
    {
      number: "2",
      title: "Get Verified",
      info: "We review your credit and documents quickly to confirm your eligibility.",
    },
    {
      number: "3",
      title: "Receive Pre-Approval",
      info: "Get your pre-approval letter and know exactly how much you can borrow.",
    },
  ];

  return (
    <div className="w-full bg-white py-24 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <h3
          className="text-2xl md:text-3xl font-bold mb-16 text-left"
          style={{ color: "#D8959B" }}
        >
          Simple steps to get pre-approved
        </h3>

        {/* Cards */}
        <div className="flex flex-wrap justify-between gap-8">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="flex-1 min-w-[250px] bg-white border rounded-3xl p-8 flex flex-col items-center shadow-md hover:shadow-lg transition-shadow duration-200"
              style={{ borderColor: "#D8959B" }}
            >
              <div
                className="text-6xl font-extrabold mb-4"
                style={{ color: "#D8959B" }}
              >
                {step.number}
              </div>
              <h4
                className="text-xl md:text-2xl font-semibold mb-3"
                style={{ color: "#D8959B" }}
              >
                {step.title}
              </h4>
              <p
                className="text-center text-sm md:text-base"
                style={{ color: "#D8959B" }}
              >
                {step.info}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
