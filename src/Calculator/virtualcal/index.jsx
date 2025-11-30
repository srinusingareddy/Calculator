import { Component } from "react";
import "./index.css";

class Calculator extends Component {
  state = { res: "" };

  handle(event) {
    this.setState({ res: this.state.res + event.target.textContent });
  }

  render() {
    return (
      <div className="calc-container">

        <div className="calc-display">
          {this.state.res}
        </div>

        <div className="row">
          <button className="btn ac" onClick={() => this.setState({ res: "" })}>A</button>
          <button className="btn" onClick={() => this.setState({ res: this.state.res.slice(0, -1) })}>D</button>
          <button className="btn" onClick={(e) => this.handle(e)}>%</button>
          <button className="btn op" onClick={(e) => this.handle(e)}>/</button>
        </div>

        <div className="row">
          <button className="btn" onClick={(e) => this.handle(e)}>7</button>
          <button className="btn" onClick={(e) => this.handle(e)}>8</button>
          <button className="btn" onClick={(e) => this.handle(e)}>9</button>
          <button className="btn op" onClick={(e) => this.handle(e)}>*</button>
        </div>

        <div className="row">
          <button className="btn" onClick={(e) => this.handle(e)}>4</button>
          <button className="btn" onClick={(e) => this.handle(e)}>5</button>
          <button className="btn" onClick={(e) => this.handle(e)}>6</button>
          <button className="btn op" onClick={(e) => this.handle(e)}>-</button>
        </div>

        <div className="row">
          <button className="btn" onClick={(e) => this.handle(e)}>1</button>
          <button className="btn" onClick={(e) => this.handle(e)}>2</button>
          <button className="btn" onClick={(e) => this.handle(e)}>3</button>
          <button className="btn op" onClick={(e) => this.handle(e)}>+</button>
        </div>

        <div className="row">
          <button className="btn" onClick={(e) => this.handle(e)}>0</button>
          <button className="btn" onClick={(e) => this.handle(e)}>00</button>
          <button className="btn" onClick={(e) => this.handle(e)}>.</button>
          <button className="btn eq" onClick={() => this.setState({ res: eval(this.state.res) })}>=</button>
        </div>

      </div>
    );
  }
}

export default Calculator;
