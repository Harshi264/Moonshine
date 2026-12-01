const CHECKOUT_SCRIPT_URL = "https://checkout.razorpay.com/v1/checkout.js";

export interface RazorpaySuccessResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayFailureResponse {
  error?: { description?: string };
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  order_id: string;
  name: string;
  description: string;
  prefill: { name: string; email: string; contact: string };
  handler: (response: RazorpaySuccessResponse) => void;
  modal: { ondismiss: () => void };
}

interface RazorpayInstance {
  open: () => void;
  on: (event: "payment.failed", callback: (response: RazorpayFailureResponse) => void) => void;
}

type RazorpayConstructor = new (options: RazorpayOptions) => RazorpayInstance;

declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

export class PaymentDismissedError extends Error {
  constructor() {
    super("The payment window was closed before the payment finished.");
    this.name = "PaymentDismissedError";
  }
}

let scriptPromise: Promise<RazorpayConstructor> | null = null;

function loadRazorpay(): Promise<RazorpayConstructor> {
  if (window.Razorpay) return Promise.resolve(window.Razorpay);
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise<RazorpayConstructor>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = CHECKOUT_SCRIPT_URL;
    script.async = true;
    script.onload = () => (window.Razorpay ? resolve(window.Razorpay) : reject(new Error("Razorpay could not start.")));
    script.onerror = () => {
      scriptPromise = null;
      script.remove();
      reject(new Error("We couldn't load Razorpay. Check your connection and try again."));
    };
    document.body.appendChild(script);
  });
  return scriptPromise;
}

export interface RazorpayCheckoutInput {
  keyId: string;
  razorpayOrderId: string;
  amount: number;
  currency: string;
  businessName: string;
  description: string;
  prefill: RazorpayOptions["prefill"];
}

export async function openRazorpayCheckout(input: RazorpayCheckoutInput): Promise<RazorpaySuccessResponse> {
  const Razorpay = await loadRazorpay();
  return new Promise<RazorpaySuccessResponse>((resolve, reject) => {
    let lastFailure: string | null = null;
    const checkout = new Razorpay({
      key: input.keyId,
      amount: input.amount,
      currency: input.currency,
      order_id: input.razorpayOrderId,
      name: input.businessName,
      description: input.description,
      prefill: input.prefill,
      handler: resolve,
      modal: { ondismiss: () => reject(lastFailure ? new Error(lastFailure) : new PaymentDismissedError()) },
    });
    checkout.on("payment.failed", (response) => {
      lastFailure = response.error?.description || "The payment was declined.";
    });
    checkout.open();
  });
}
