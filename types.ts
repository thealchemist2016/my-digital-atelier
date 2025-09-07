import { IronSessionData } from "iron-session";

export interface User {
    _id: string;
    email: string;
    password?: string; // password might not always be returned
    wakatimeApiKey?: string;
}

declare module 'iron-session' {
  interface IronSessionData {
    user?: User & { isAuthenticated: boolean };
  }
}
