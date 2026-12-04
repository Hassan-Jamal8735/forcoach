export type SubscriptionStatus =
  | "none"
  | "incomplete"
  | "trialing"
  | "active"
  | "past_due"
  | "canceled"
  | "unpaid";

export type Plan = "monthly" | "yearly";

export type BillingStatus = {
  /** Where the plan is billed; "granted" = free access from the admin. */
  source: "stripe" | "apple" | "granted" | null;
  status: SubscriptionStatus;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
  promoCode: string | null;
  discountPercentOff: number | null;
  plan: Plan | null;
  yearlyDiscountPercentOff: number | null;
  enforced: boolean;
  hasAccess: boolean;
};
