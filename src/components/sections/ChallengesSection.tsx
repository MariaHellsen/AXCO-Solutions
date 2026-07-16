
const challenges = [
  {
    number: "01",
    question: "Spending months searching, but unable to identify and connect with the right distributors or integrators in Europe?",
  },
  {
    number: "02",
    question: "Attending trade shows with poor results, failing to secure meetings with real decision-makers?",
  },
  {
    number: "03",
    question: "Planning expensive business trips that lack structure, with few high-quality appointments?",
  },
];

export function ChallengesSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        {/* Intro */}
        <div className="mb-10">
          <p className="text-2xl sm:text-3xl font-normal text-foreground leading-snug text-left">
            Entering the European market is a critical step for global growth, yet its complexity—unfamiliar business cultures, fragmented channels, and high entry barriers—often stops even the most ambitious manufacturers before they begin.
          </p>
        </div>

        {/* Challenges Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-semibold text-foreground">
            Do these challenges sound familiar?
          </h2>
        </div>

        {/* Numbered Challenges List */}
        <div className="max-w-4xl mx-auto mb-10">
          <div className="space-y-6">
            {challenges.map((challenge, index) => (
              <div
                key={index}
                className="flex items-start gap-6 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="text-5xl sm:text-6xl font-bold text-foreground/20 leading-none select-none">
                  {challenge.number}
                </span>
                <p className="text-foreground/80 text-lg leading-relaxed pt-2">
                  {challenge.question}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Solution Statement */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            Our Solution
          </h2>
          <p className="mt-6 text-lg sm:text-xl text-foreground leading-relaxed">
            We open doors, arrange key meetings, and orchestrate high-impact visits, so you can focus on winning the business.
          </p>
        </div>
      </div>
    </section>
  );
}
