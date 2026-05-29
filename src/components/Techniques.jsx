import React from 'react';

function Techniques() {
  return (
    <div>
      <section className="techniques">  
        <h2>Study Techniques</h2>    
        <div className="tech">    
            <h3>Pomodoro Technique</h3>    
            <p>Study for 25 minutes, then take a 5-minute break. Repeat 4 times, then take a longer break.</p>    
        </div>    
        <div className="tech">    
            <h3>Active Recall</h3>    
            <p>Instead of just reading, test yourself by asking questions and trying to remember answers.</p>    
        </div>    
        <div className="tech">    
            <h3>Spaced Repetition</h3>    
            <p>Review your lessons over time instead of studying everything in one day.</p>    
        </div>  
      </section>
    </div>
  );
}

export default Techniques;