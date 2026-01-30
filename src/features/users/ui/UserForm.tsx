import { useState } from "react";

type Props = {};
export const UserForm = ({}: Props) => {
  const isValidEmail = (email: string) => {
    email.includes("@");
  };
  const [email, setEmail] = useState("");

  const onSubmit = () => {};
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setEmail(e.target.value);

  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="id" />
      <input id="email" onChange={onChange} />
    </form>
  );
};
