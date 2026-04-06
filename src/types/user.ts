export type UserRole = "learner" | "expert" | "verifier" | "admin";
export type User = {
  fullName: string;
  username: string;
  email: string;
  isMailVerified: boolean;
  role: UserRole;
};

export type FullName = {
  firstName: string;
  middleName?: string;
  lastname: string;
};
export type RegResUser = {
  fullName: FullName;
  email: string;
};
