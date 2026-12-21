import { MailIcon, PhoneIcon, ViberIcon, WhatsAppBrandIcon } from "@/components/icons";
import type { Channel, ChannelId } from "@/lib/contact";

const icons: Record<ChannelId, React.ReactNode> = {
  viber: <ViberIcon />,
  whatsapp: <WhatsAppBrandIcon />,
  email: <MailIcon />,
  telephone: <PhoneIcon />,
};

function Body({ channel }: { channel: Channel }) {
  return (
    <>
      <span className={`card-icon card-icon-${channel.id}`}>{icons[channel.id]}</span>
      <span className="card-title">{channel.label}</span>
      <span className="card-caption">{channel.caption}</span>
      {channel.preview ? <span className="card-preview">Preview only</span> : null}
    </>
  );
}

/** One equally weighted channel card. The whole surface is the link or button. */
export function ContactMethodCard({
  channel,
  expanded,
  onActivate,
}: {
  channel: Channel;
  expanded?: boolean;
  onActivate: (id: ChannelId) => void;
}) {
  if (channel.href) {
    const external = channel.href.startsWith("http");
    return (
      <a
        className="contact-card"
        href={channel.href}
        onClick={() => onActivate(channel.id)}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        <Body channel={channel} />
      </a>
    );
  }

  return (
    <button
      type="button"
      className="contact-card"
      aria-expanded={expanded}
      aria-controls="contact-detail"
      onClick={() => onActivate(channel.id)}
    >
      <Body channel={channel} />
    </button>
  );
}
