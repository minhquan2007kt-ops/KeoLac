import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Hàm tiện ích để gộp các class Tailwind CSS
 * Giúp giải quyết xung đột class và gộp class có điều kiện
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}