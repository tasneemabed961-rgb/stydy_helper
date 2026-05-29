import React from 'react';

function Todo() {
  
  // هاد كود الـ JavaScript القديم تبعك بالظبط
  function addTask() {    
    let taskInput = document.getElementById("taskInput");    
    let timeInput = document.getElementById("timeInput");    
    let taskText = taskInput.value;    
    let timeValue = timeInput.value;    
  
    if (taskText === "" || timeValue === "") {    
        alert("Please enter both task and time!");    
        return;    
    }    
  
    let tableBody = document.getElementById("taskList");    
    let row = tableBody.insertRow();    
  
    row.innerHTML = `    
        <td><input type="checkbox" onclick="toggleTask(this)"></td>    
        <td class="task-text">${taskText}</td>    
        <td class="time-text">${timeValue}</td>    
    `;    
        
    taskInput.value = "";    
    timeInput.value = "";    
  }    
  
  function toggleTask(checkbox) {    
    let row = checkbox.parentElement.parentElement;     
    if (checkbox.checked) {    
        row.style.textDecoration = "line-through";    
        row.style.color = "gray";    
    } else {    
        row.style.textDecoration = "none";    
        row.style.color = "black";    
    }    
  }

  // عشان الـ React يشوف الـ functions القديمة، بنربطها بـ window
  window.addTask = addTask;
  window.toggleTask = toggleTask;

  return (
    <div>
      <h2 style={{textAlign: 'center', marginTop: '20px'}}>My Study Tasks</h2>    
      <div className="todo-container">    
        <input type="text" id="taskInput" placeholder="What to study?" />    
        <input type="time" id="timeInput" />     
        <button onClick={addTask}>Add Task</button>    
        
        <table id="todoTable" style={{marginTop: '20px', width: '80%', marginLeft: 'auto', marginRight: 'auto'}}>    
          <thead>    
              <tr>    
                  <th>Status</th>    
                  <th>Task</th>    
                  <th>Time</th>    
              </tr>    
          </thead>    
          <tbody id="taskList">    
          </tbody>    
        </table>
      </div>
    </div>
  );
}

export default Todo;