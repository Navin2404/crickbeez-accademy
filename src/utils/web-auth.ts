import { Request } from "express";

export interface WebAuthRequest extends Request {
  user_id?: string;
  role?: string;
  selfie?: string;
  profile_photo?: string;
  type?: string;
}
