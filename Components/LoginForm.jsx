import React, { Component } from "react";
import "./LoginForm.css";

class LoginForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      username: "",
      password: "",
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    console.log("Username:", this.state.username);
    console.log("Password:", this.state.password);
  };

  render() {
    return (
      <div id="formContainer">
        <form onSubmit={this.handleSubmit} style={{ width: "100%" }}>
          <label htmlFor="userName">Enter Username: </label>
          <input
            type="text"
            id="userName"
            name="username"
            value={this.state.username}
            onChange={this.handleChange}
          />

          <label htmlFor="password">Enter Password: </label>
          <input
            type="password"
            id="password"
            name="password"
            value={this.state.password}
            onChange={this.handleChange}
          />

          <button type="submit" id="submit">
            Submit
          </button>
        </form>
      </div>
    );
  }
}

export default LoginForm;
