import express from "express";

declare global {
  namespace Express {
    interface Request {
      user_id?: string;
      role?: string;
      selfie?: string;
      profile_photo?: string;
      type?: string;
    }
  }
}
