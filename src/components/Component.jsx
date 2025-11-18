import React, { Component } from "react";
import "./Component.css";

class ComponentTimer extends Component {
  constructor() {
    super();
    this.state = {
      time: new Date().toLocaleTimeString(),
    };
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({
        time: new Date().toLocaleTimeString(),
      });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    return (
      <div className="timer-box">
        <h2 className="title">Current Time</h2>
        <h3 className="time-display">{this.state.time}</h3>
      </div>
    );
  }
}

export default ComponentTimer;
