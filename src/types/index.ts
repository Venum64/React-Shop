export interface IRegistr {
  username: string;
  password: string;
  password2: string;
  email: string;
}

export interface ILogin {
  username: string;
  password: string;
}
export interface IUser {
  username: string;
  password: string;
  email: string;
  avatar: null | string;
}

export interface IUserUpdate {
  username: string;
  password: string;
  email: string;
}

export interface IUser {}