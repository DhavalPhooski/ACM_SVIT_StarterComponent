import Link from 'next/link';

export default function Home() {
  return (
    <div className="page-container">
      
      {/*HERO SECTION */}
      <section className="HeroSection">
        <h1 className="title-main">ACM SVIT Chapter</h1>
        <h2 className="subtitle">
          Advancing Computing as a Science & Profession
        </h2>
        <p className="hero-description">
          We are SVIT's premier community of passionate students dedicated to exploring the world of technology, coding, and innovation.
        </p>
        <Link href="/about" className="btn-primary">
          Learn More About Us
        </Link>
      </section>

      {/* {TagLine} */}
      <section className="tagLine">
        <p>
          The Association for Computing Machinery (ACM) is the world's largest educational and scientific computing society. It delivers resources that advance computing as a science and a profession.
        </p>
      </section>

      {/*UPCOMING EVENTS SECTION */}
      <section className="EventsSection">
        <h2>Upcoming Events</h2>
        <div className="event-highlight-box">
          <h3>Inauguration Ceremony</h3>
          <p className="event-text">Join us as we officially launch the first ACM chapter at our college!</p>
          <Link href="/events" className="btn-primary btn-small">
            View Timeline
          </Link>
        </div>
      </section>

    </div>
  );
}