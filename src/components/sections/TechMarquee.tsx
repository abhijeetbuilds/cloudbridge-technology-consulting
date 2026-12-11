const techLabels = [
  "Azure",
  "AWS",
  "Java",
  ".NET",
  "OpenAPI",
  "OAuth2",
  "Kubernetes",
  "Terraform",
  "GitHub Copilot",
];

const marqueeItems = [...techLabels, ...techLabels];

export function TechMarquee() {
  return (
    <section
      data-nav-theme="light"
      aria-label="Technology capabilities"
      className="border-y border-[rgba(20,17,13,0.10)] bg-[#faf9f7] py-4"
    >
      <div className="tech-marquee group overflow-hidden">
        <div className="tech-marquee-track flex min-w-max items-center gap-8 whitespace-nowrap px-4 py-2 text-[1.15rem] text-[#14110d]/45 sm:text-[1.3rem]">
          {marqueeItems.map((item, index) => (
            <span key={`${item}-${index}`} className="font-serif tracking-[0.02em]">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
