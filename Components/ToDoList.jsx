import React, { Component } from "react";
class ToDoList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      tasks: [],
      newTask: "",
    };
  }

  handleChange = (e) => {
    this.setState({ newTask: e.target.value });
  };

  addTask = (e) => {
    const { newTask, tasks } = this.state;
    if (newTask.trim() != "") {
      this.setState({
        tasks: [...tasks, newTask],
        newTask: "",
      });
    }
  };

  render() {
    return (
      <>
        <div style={{ padding: "20px" }}>
          <h2>To-Do List</h2>

          <input
            type="text"
            value={this.state.newTask}
            onChange={this.handleChange}
            placeholder="Enter a Task"
          />

          <button onClick={this.addTask}>Add Task</button>
          <ul>
            {this.state.tasks.map((task, index) => {
              return <li key={index}> {task} </li>;
            })}
          </ul>
        </div>
      </>
    );
  }
}

export default ToDoList;
