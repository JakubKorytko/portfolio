import { type ReactNode } from "react";

type ConditionalProps = {
  showWhen: boolean;
  children: ReactNode;
};

export default function Conditional({ showWhen, children }: ConditionalProps) {
  if (showWhen) return children;
  return null;
}
