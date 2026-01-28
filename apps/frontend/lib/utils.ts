import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(
  value: number,
  options: {
    minimumFractionDigits?: number;
    maximumFractionDigits?: number;
    showSign?: "positive" | "negative" | "none";
  } = {},
): string {
  const {
    minimumFractionDigits = 2,
    maximumFractionDigits = 2,
    showSign = "none",
  } = options;

  const absValue = Math.abs(value);
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits,
    maximumFractionDigits,
  }).format(absValue);

  if (showSign === "positive") {
    return `+${formatted}`;
  }

  if (showSign === "negative") {
    return `-${formatted}`;
  }

  return formatted;
}

export function formatNumber(
  value: number,
  options: {
    minimumFractionDigits?: number;
    maximumFractionDigits?: number;
    showSign?: "positive" | "negative" | "none";
  } = {},
): string {
  const {
    minimumFractionDigits = 0,
    maximumFractionDigits = 2,
    showSign = "none",
  } = options;

  const absValue = Math.abs(value);
  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits,
    maximumFractionDigits,
  }).format(absValue);

  if (showSign === "positive") {
    return `+${formatted}`;
  }

  if (showSign === "negative") {
    return `-${formatted}`;
  }

  return formatted;
}

export function formatPercentage(
  value: number,
  options: {
    minimumFractionDigits?: number;
    maximumFractionDigits?: number;
    showSign?: "positive" | "negative" | "none";
  } = {},
): string {
  const {
    minimumFractionDigits = 2,
    maximumFractionDigits = 2,
    showSign = "none",
  } = options;

  const absValue = Math.abs(value);
  const formatted = new Intl.NumberFormat("en-US", {
    style: "percent",
    minimumFractionDigits,
    maximumFractionDigits,
  }).format(absValue / 100); // Convert percentage to decimal

  if (showSign === "positive") {
    return `+${formatted}`;
  }

  if (showSign === "negative") {
    return `-${formatted}`;
  }

  return formatted;
}
