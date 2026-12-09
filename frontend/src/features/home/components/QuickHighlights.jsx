
const highlights = [
  {
    value: "CSE",
    label: "Computer Science Engineering",
  },
  {
    value: "Finalist",
    label: "Hackathon Achievements",
  },
  {
    value: "SGC",
    label: "Student Leadership",
  },
  {
    value: "3+",
    label: "Internship Experiences",
  },
];

function QuickHighlights() {
  return (
    <section className="quick-highlights">
      <div className="quick-highlights-container">
        <p className="section-label">A QUICK GLANCE</p>

        <h2>
          Beyond <span>the Code.</span>
        </h2>

        <div className="highlights-grid">
          {highlights.map((item) => (
            <article className="highlight-card" key={item.label}>
              <h3>{item.value}</h3>
              <p>{item.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default QuickHighlights;
