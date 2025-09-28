import React, { Component } from "react";

class ToggleButton extends Component {
  constructor(props) {
    super(props);
    this.state = { isOn: false };
  }

  toggleState = () => {
    console.log("hi");
    this.setState((prevState) =>( {
      isOn: !prevState.isOn
    }));
  };

  render() {
    return (
      <>
        <button
          style={{
            border: "1px solid blue",
            padding: "15px",
            alignItems: "center",
            paddingRight: "50px",
          }}
          onClick={this.toggleState}
        >
          {this.state.isOn ? "ON" : "OFF"}
        </button>
      </>
    );
  }
}

export default ToggleButton;
