import { Component } from "react";

class Counter extends Component {

  constructor(props) {
    super(props);
    this.state = { count:0};
  }

  increment = () => {
    this.setState({ count: this.state.count + 1});
  }

  decrement = () => {
    this.setState({ count: this.state.count - 1})
  }
  render() {
    return (
      <>
      <span 
      style={{ 
        border: '2px solid red', padding: '70px',
        fontSize: '100px',
        alignItems: "center",
        justifyContent: 'center'
      }}
      >{this.state.count} </span>
      <br />
        <button
        style={{
          padding: '5px',
          borderRadius: '20%',
          marginRight: '10px'
        }}  
        onClick={this.increment}
        >Increment</button>
        <button
        style={{
          padding: '5px',
          borderRadius: '20%'
        }}
        onClick={this.decrement}
        >Decrement</button>
      </>
    );
  }
}

export default Counter;
