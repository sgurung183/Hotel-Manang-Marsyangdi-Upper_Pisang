import Link from "next/link";
import { getWhatsAppLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/icons";

export function WhatsAppButton({
  className,
  label,
  message,
  children,
}: {
  className?: string;
  label?: string;
  message?: string;
  children?: React.ReactNode;
}) {
  const link = getWhatsAppLink(message);
  const content = children ?? <WhatsAppIcon />;

  if (link.external) {
    return (
      <a
        className={className}
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
      >
        {content}
      </a>
    );
  }

  return (
    <Link className={className} href={link.href} aria-label={label}>
      {content}
    </Link>
  );
}
