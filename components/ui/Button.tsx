import { ArrowUpRight } from "lucide-react";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  download?: boolean;
  type?: "button" | "submit" | "reset";
  target?: string;
  rel?: string;
  className?: string;
}

export default function Button(props: ButtonProps) {
  const styles = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary sm:flex-1";

  const { children, href, type, className, ...rest } = props;

  if (href) {
    return (
      <a
        href={href}
        className={`${styles} ${className}`}
        {...rest}
      >
        {children}
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    )
  }

  return (
    <button
      className={`${styles} ${className}`}
      type={type}
      {...rest}
    >
      {children}
      <ArrowUpRight size={16} aria-hidden="true" />
    </button>
  );
}