import React from 'react';

function Tips() {
  return (
    <div>
      <section className="hero">    
        <h2>Study Tips</h2>    
        <p>Here are some useful tips to improve your study habits.</p>    
      </section>  
      <section className="tips">    
        <div className="tip">    
            <h3>Stay Organized</h3>    
            <p>Keep your notes and materials in order.</p>    
        </div>  
        <div className="tip">    
            <h3>Take Breaks</h3>    
            <p>Short breaks help improve focus.</p>    
        </div>    
        <div className="tip">    
            <h3>Practice Daily</h3>    
            <p>Consistency is key to success.</p>    
        </div>    
        <div className="tip">    
            <h3>Study With Friends</h3>    
            <p>Group study helps understanding.</p>    
        </div>    
        <div className="tip">    
            <h3>Sleep Well</h3>    
            <p>Good sleep improves memory.</p>    
        </div>    
        <div className="tip">    
            <h3>Use Short Breaks</h3>    
            <p>Studying in focused sessions with 5–10 minute breaks keeps your mind fresh.</p>    
        </div>    
        <div className="tip">    
            <h3>Stay Organized</h3>    
            <p>Keep notes, assignments, and deadlines in one place to reduce stress.</p>    
        </div>    
        <div className="tip">    
            <h3>Practice Active Recall</h3>    
            <p>Test yourself instead of just rereading notes—it improves memory retention.</p>    
        </div>    
        <div className="tip">    
            <h3>Mix Subjects</h3>    
            <p>Switching between topics prevents boredom and helps your brain make connections.</p>    
        </div>    
        <div className="tip">    
            <h3>Healthy Habits</h3>    
            <p>Good sleep, water, and exercise boost concentration and memory.</p>    
        </div>  
      </section>    
      <div className="join-btn">    
          <a href="/join" className="btn">Join Us</a>    
      </div>
    </div>
  );
}

export default Tips;