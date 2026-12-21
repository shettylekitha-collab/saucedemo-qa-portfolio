export interface User {
  username: string;
  password: string;
}

const PASSWORD = 'secret_sauce'; // public password of the demo shop

export const users: Record<'standard' | 'lockedOut' | 'problem', User> = {
  standard: { username: 'standard_user', password: PASSWORD },
  lockedOut: { username: 'locked_out_user', password: PASSWORD },
  problem: { username: 'problem_user', password: PASSWORD },
};