const education = [
  {
    year: '2025',
    level: 'Alim',
    qualification: 'Higher Secondary level',
    institution: 'Ashan Nagar (A,B,C,D) Alim Madrasah',
    location: 'Jhenaidah, Bangladesh',
    current: true,
  },
  {
    year: '2023',
    level: 'Dakhil',
    qualification: 'Secondary level',
    institution: 'Ashan Nagar (A,B,C,D) Alim Madrasah',
    location: 'Jhenaidah, Bangladesh',
  },
  {
    year: '2020',
    level: 'JDC',
    qualification: 'Junior Dakhil Certificate',
    institution: '',
    location: '',
  },
];

export default function Education() {
  return (
    <section id="education">
      <div className="container">
        <div className="section-number">02 / Education</div>
        <div className="section-head" data-reveal>
          <h2>My academic journey.</h2>
          <p>
            A timeline of my formal education, from junior-level studies through
            the Alim qualification.
          </p>
        </div>

        <div className="education-timeline">
          {education.map((item, index) => (
            <article
              className="education-card card"
              data-reveal
              key={item.level}
            >
              <div className="education-year">
                <span>{item.year}</span>
                <span className="education-index">0{index + 1}</span>
              </div>
              <div className="education-content">
                <div className="education-heading">
                  <h3>{item.level}</h3>
                  <span className="education-status">
                    {item.qualification}
                  </span>
                </div>
                {item.institution ? (
                  <p className="education-institution">{item.institution}</p>
                ) : null}
                {item.location ? (
                  <p className="education-location">{item.location}</p>
                ) : null}
              </div>
              <span className="education-marker" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
