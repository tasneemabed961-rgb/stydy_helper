import React from 'react';

function Join() {
  return (
    <div>
      <section className="form-section">    
        <h2>Join Us</h2>  
        <form>    
          <input type="text" placeholder="Your Name" required /><br />    
          <input type="email" placeholder="Email" required /><br />    
          <input type="password" placeholder="Password" required /><br />    
          <p>Select Subjects:</p>    
          <input type="checkbox" /> Math <br />    
          <input type="checkbox" /> English <br />    
          <input type="checkbox" /> Programming <br />    
          <input type="checkbox" /> Physics <br />    
          <input type="checkbox" /> Chemistry <br /><br />    
          <button type="submit">Submit</button>
        </form>  
      </section>
    </div>
  );
}

export default Join;