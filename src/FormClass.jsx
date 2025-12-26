import { Component } from "react";

export default class FormClass extends Component {
  constructor() {
    super();
    this.state = {
      email: "",
      password: "",
    };
  }

  formHandler = (e) => {
    this.setState({ ...this.state, [e.target.name]: e.target.value });
  };

  formSubmit = (e) => {
    e.preventDefault();
    console.log(this.state);

    this.setState({ email: "", password: "" });
  };

  render() {
    return (
      <form onSubmit={(e) => this.formSubmit(e)}>
        <label htmlFor="">Email</label>
        <input
          type="email"
          onChange={(e) => this.formHandler(e)}
          value={this.state.email}
          name="email"
          id="email"
        />
        <label htmlFor="">Password</label>
        <input
          type="password"
          value={this.state.password}
          onChange={(e) => this.formHandler(e)}
          name="password"
          id="password"
        />
        <button type="submit">Submit</button>
      </form>
    );
  }
}
