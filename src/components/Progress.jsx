import React from 'react';

function Progress() {
  return (
    <div>
      <section className="progress-section">  
        <h2>My Study Progress</h2>    
        <h3>Math</h3>    
        <div className="progress">    
            <div className="bar" style={{width:'80%'}}>80%</div>    
        </div>    
        <h3>English</h3>    
        <div className="progress">    
            <div className="bar" style={{width:'60%'}}>60%</div>    
        </div>    
        <h3>Programming</h3>    
        <div className="progress">    
            <div className="bar" style={{width:'70%'}}>70%</div>    
        </div>    
        <h3>Physics</h3>    
        <div className="progress">    
            <div className="bar" style={{width:'50%'}}>50%</div>    
        </div>    
        <h3>Chemistry</h3>    
        <div className="progress">    
            <div className="bar" style={{width:'40%'}}>40%</div>    
        </div>  
      </section>
    </div>
  );
}

export default Progress;