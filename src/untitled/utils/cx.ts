import { twMerge } from "tailwind-merge";

export function cx(...classes: (string | false | undefined | null)[]) {
  return twMerge(classes.filter(Boolean).join(" "));
}
