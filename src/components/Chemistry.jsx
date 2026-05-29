import React from 'react';

function Chemistry() {
  return (
    <div>
      <section className="hero">    
        <h2>Chemistry</h2>    
      </section>  
      <section className="lessons">  
        <div className="lesson">    
            <h3>Atoms</h3>    
            <p>Learn the structure of atoms.</p>    
        </div>  
        <div className="lesson">    
            <h3>Periodic Table</h3>    
            <p>Understand elements and their properties.</p>    
        </div>  
        <div className="lesson">    
            <h3>Chemical Reactions</h3>    
            <p>Study how substances react.</p>    
        </div>  
        <div className="lesson">    
            <h3>Acids & Bases</h3>    
            <p>Learn about pH and reactions.</p>    
        </div>  
      </section>
    </div>
  );
}

export default Chemistry;