import { ApiResponse } from "../api/api-response";
import { IUser } from "./iuser";

export interface ILoginPayload {
    token: string;
    user: IUser;
  }
  
  export type LoginResponse = ApiResponse<ILoginPayload>;