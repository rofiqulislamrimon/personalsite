const education = [
  {
    year: 'Present',
    level: 'Fazil',
    qualification: 'Currently studying',
    institution: '',
    location: 'Bangladesh',
  },
  {
    year: 'Present',
    level: 'Honours',
    qualification: 'Currently studying',
    institution: '',
    location: 'Bangladesh',
  },
  {
    year: '2025',
    level: 'Alim',
    qualification: 'Higher Secondary level',
    institution: 'Ashan Nagar (A,B,C,D) Alim Madrasah',
    location: 'Jhenaidah, Bangladesh',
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

        <div className="section-head" data-reveal>
          <h2>My academic journey.</h2>
          <p>
            My current studies in Fazil and Honours, alongside my completed
            Alim, Dakhil, and JDC qualifications.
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
