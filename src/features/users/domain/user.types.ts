type Gender = "female" | "male";
type Status = "active" | "inactive";

export type User = {
  id: number;
  name: string;
  email: string;
  gender: Gender;
  status: Status;
};
