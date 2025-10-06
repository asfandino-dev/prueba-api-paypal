import { config } from "dotenv";
config();
export const PORT  = 10000;
export const HOST = 'https:https://prueba-api-paypal.onrender.com/';
export const PAYPAL_API_CLIENT = process.env.PAYPAL_API_CLIENT;
export const PAYPAL_API_SECRET = process.env.PAYPAL_API_SECRET;

export const PAYPAL_API = 'https://api-m.paypal.com'

console.log(PAYPAL_API_CLIENT);
console.log(PAYPAL_API_SECRET);
console.log(PAYPAL_API);