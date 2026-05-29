import React from 'react';

function Schedule() {
  return (
    <div>
      <section className="hero">    
        <h2>Weekly Schedule</h2>    
        <p>Plan your study week effectively.</p>    
      </section>  
      <section className="schedule">    
        <table>    
          <thead>
            <tr>                 
              <th>Time</th>    
              <th>Subject</th>    
            </tr>  
          </thead>
          <tbody>
            <tr>    
              <td>Monday 8:00am-10:00am / 1:00pm-3:00pm</td>    
              <td>Math</td>    
            </tr>  
            <tr>    
              <td>Monday 10:30am-12:30pm / 3:30pm-5:30pm</td>    
              <td>English</td>    
            </tr>  
            <tr>    
              <td>Tuesday 9:00am-11:00am / 1:00pm-3:00pm</td>    
              <td>Programming</td>    
            </tr>  
            <tr>    
              <td>Wednesday 8:00am-10:00am / 1:00pm-3:00pm</td>    
              <td>Physics</td>    
            </tr>  
            <tr>    
              <td>Wednesday 10:30am-12:30pm / 3:30pm-5:30pm</td>    
              <td>Chemistry</td>    
            </tr>  
            <tr>    
              <td>Thursday 9:00am-11:00am / 1:00pm-4:00pm</td>    
              <td>Revision</td>    
            </tr>  
          </tbody>
        </table>  
      </section>    
      <div className="next-btn">    
          <a href="/subjects" className="btn">Next</a>    
      </div>  
    </div>
  );
}

export default Schedule;