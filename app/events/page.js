"use client";
import { useState, useEffect } from 'react';

export default function Events() {
  const [daysLeft, setDaysLeft] = useState(10); 

  useEffect(() => {
    const timer = setInterval(() => {
      setDaysLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 86400000); 
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="page-container">
      <h1 className="title-main">Events & Activities</h1>

      {/* Countdown Card */}
      <section className="white-card" style={{ textAlign: 'center', background: 'linear-gradient(to right, #ffffff, #f0f7ff)' }}>
        <h2 style={{ color: 'var(--acm-blue)' }}>Next Big Event In</h2>
        <div style={{ fontSize: '4rem', fontWeight: 'bold', margin: '1rem 0' }}>
          {daysLeft} <span style={{ fontSize: '1.5rem', color: 'var(--text-light)' }}>Days</span>
        </div>
        <h3>ACM Chapter Inauguration</h3>
      </section>

      {/* Event List Card */}
      <section className="EventParent">
        <h2>Past & Upcoming Events</h2>
        
        {/* Individual Event Layout */}
        <div className="EventCard" >
          
          {/* Simple gray box to hold your photo later */}
          <div style={{ width: '300px', height: '200px', backgroundColor: '#eaeaea', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#999' }}>Event Photo Placeholder</span>
          </div>

          <div style={{ flex: '1', minWidth: '250px', marginLeft:'2rem'}}>
            <h3>Web Development Bootcamp</h3>
            <p style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>
              A hands-on workshop covering the basics of HTML, CSS, and modern JS frameworks. Perfect for beginners looking to build their first website.
            </p>
            <span style={{ backgroundColor: '#e6f0ff', color: 'var(--acm-blue)', padding: '0.4rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' }}>
              Date: TBA
            </span>
          </div>

        </div>
      </section>
    </div>
  );
}