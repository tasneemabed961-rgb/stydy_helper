import React from 'react';

function MathPage() {
  return (
    <div>
      <section className="hero">    
        <h2>Math</h2>    
      </section>  
      <section className="lessons">  
        <div className="lesson">    
            <h3>Algebra</h3>    
            <p>Learn equations and variables.</p>    
        </div>    
        <div className="lesson">    
            <h3>Geometry</h3>    
            <p>Study shapes and angles.</p>    
        </div>    
        <div className="lesson">    
            <h3>Calculus</h3>    
            <p>Understand limits and derivatives.</p>    
        </div>    
        <div className="lesson">    
            <h3>Statistics</h3>    
            <p>Learn data analysis basics.</p>    
        </div>  
      </section>
    </div>
  );
}

export default MathPage;