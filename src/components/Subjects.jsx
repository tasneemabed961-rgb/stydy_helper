import React from 'react';

function Subjects() {
  return (
    <div>
      <section className="hero">    
        <h2>Subjects</h2>    
        <p>Manage your study subjects.</p>    
      </section>  
      <section className="subjects">    
        <div className="subject">    
            <h3>Math</h3>    
            <p>Focus on problem solving and practice daily.</p>    
            <a href="/math">Math</a>    
        </div>  
        <div className="subject">    
            <h3>English</h3>    
            <p>Improve vocabulary and reading skills.</p>    
            <a href="/english">English</a>    
        </div>    
        <div className="subject">    
            <h3>Programming</h3>    
            <p>Practice coding and build projects.</p>    
            <a href="/programming">Programming</a>    
        </div>    
        <div className="subject">    
            <h3>Physics</h3>    
            <p>Practice physics and solve problems.</p>    
            <a href="/physics">Physics</a>    
        </div>    
        <div className="subject">    
            <h3>Chemistry</h3>    
            <p>Explore chemistry and do experiments.</p>    
            <a href="/chemistry">Chemistry</a>    
        </div>  
      </section>
    </div>
  );
}

export default Subjects;