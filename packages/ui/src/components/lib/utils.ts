
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type userDetails = {
  name?: string;
  email?: string;
  preferred_username?: string;
  'cognito:groups'?: string[];
};


