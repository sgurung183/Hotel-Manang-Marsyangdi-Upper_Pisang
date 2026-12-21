/**
 * Cloudflare Pages Function: POST /api/inquiry
 * Validates a reservation inquiry, verifies Turnstile, and emails the hotel through Resend.
 * No database: the hotel's inbox is the inquiry record. Logic lives in ../_shared/handler.ts.
 */
import { handleInquiry, type InquiryEnv } from "../_shared/handler.ts";

export const onRequest = (context: { request: Request; env: InquiryEnv }) =>
  handleInquiry(context.request, context.env);
