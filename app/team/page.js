export default function Team() {
  const teamMembers = [
    { role: "Faculty Sponsor", name: "Prof. [Name]" },
    { role: "Chair", name: "[Your Name]" },
    { role: "Vice Chair", name: "[Name]" },
    { role: "Webmaster", name: "[Name]" },
  ];

  return (
    <div className="page-container">
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 className="title-main">Meet the Team</h1>
        <p style={{ color: 'var(--text-light)', fontSize: '1.1rem' }}>
          The students and faculty driving the ACM SVIT chapter.
        </p>
      </div>

      {/* Simple Grid for Team Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
        
        {teamMembers.map((member, index) => (
          <div key={index} className="white-card" style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            
            {/* Circle for profile picture */}
            <div style={{ width: '100px', height: '100px', backgroundColor: '#eaeaea', borderRadius: '50%', margin: '0 auto 1rem auto' }}></div>
            
            <h3>{member.name}</h3>
            <p style={{ color: 'var(--acm-blue)', fontWeight: '500' }}>{member.role}</p>
          </div>
        ))}

      </div>
    </div>
  );
}