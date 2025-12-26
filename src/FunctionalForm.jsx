import { useState } from "react";

const FormFunctional = () => {
  const [data, setData] = useState({ email: "", password: "" });

  const formHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const formSubmit = (e) => {
    e.preventDefault();
    console.log(data);

    setData({ email: "", password: "" });
  };

  return (
    <form onSubmit={(e) => formSubmit(e)}>
      <label htmlFor="">Email</label>
      <input
        type="email"
        onChange={(e) => formHandler(e)}
        value={data.email}
        name="email"
        id="email"
      />
      <label htmlFor="">Password</label>
      <input
        type="password"
        value={data.password}
        onChange={(e) => formHandler(e)}
        name="password"
        id="password"
      />
      <button type="submit">Submit</button>
    </form>
  );
};

export default FormFunctional;
