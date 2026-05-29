import React, { useEffect, useState } from 'react';

function Home() {
  // عداد بسيط بيبدأ من الصورة رقم 0
  const [activeIndex, setActiveIndex] = useState(0);
  const images = ["/logo.jpg", "/study2.jpg", "/study3.jpg"];

  // هاد التايمر بيغير رقم الصورة كل ثانيتين تلقائياً
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 2000); // 2000 مللي ثانية = ثانيتين

    return () => clearInterval(timer); // تنظيف التايمر عند مغادرة الصفحة
  }, []);

  return (
    <div>
      {/* الكاروسيل الذكي بنظام الـ React الصافي */}
      <div className="carousel slide">
        <div className="carousel-inner">
          {images.map((img, index) => (
            <div key={index} className={`carousel-item ${index === activeIndex ? 'active' : ''}`}>
              <img src={img} className="d-block w-100" alt="study" />
            </div>
          ))}
        </div>
      </div>

      <section className="hero">
        <h2>Organize Your Study Life</h2>
        <p>This website helps you manage your time and improve your study habits.</p>
        <a href="/join" className="mybtn" style={{marginRight: '10px'}}>Join Us</a>
        <a href="/tips" className="mybtn">Study Tips</a>
      </section>

      <section className="about">
        <h2>About Us</h2>
        <p>
          We are students who built this website to help others study better, stay organized, and succeed in their academic life.
          Our goal is to create a supportive space where learners can access tools, resources, and strategies that make studying more effective and enjoyable.
        </p>
      </section>

      <section className="side-image">
        <img src="/logoandpeople.jpg" alt="Study Helper" />
      </section>

      <section className="why">
        <h2>Why Choose Us?</h2>
        <p>Easy and simple design for all students</p>
        <p>Helps you organize your study time</p>
        <p>Provides useful tips and guidance</p>
      </section>

      <section className="contact">
        <h2>Contact Us</h2>
        <p>Phone: +96171494773</p>
        <p>Email: studyhelper@gmail.com</p>
      </section>
    </div>
  );
}

export default Home;