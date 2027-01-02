"use client";

import { useState } from "react";
import { ContactMethodCard } from "@/components/contact-method-card";
import { CopyButton } from "@/components/copy-button";
import { facebook, hotel } from "@/content/site";
import type { Channel, ChannelId } from "@/lib/contact";

type Phone = { display: string; tel: string };

/** The primary contact destination: telephone and Messenger (plus other verified channels). */
export function ContactSection({ channels, phones }: { channels: Channel[]; phones: Phone[] }) {
  const [active, setActive] = useState<ChannelId | null>(null);

  const activeChannel = channels.find((channel) => channel.id === active) ?? null;

  return (
    <section className="contact-section" aria-labelledby="contact-heading">
      <div className="contact-inner">
        <p className="contact-eyebrow">We look forward to welcoming you</p>
        <h2 id="contact-heading">Let&rsquo;s Plan Your Stay</h2>
        <p className="contact-lede">
          Whether you&rsquo;re planning your Himalayan adventure or already on the trail, we&rsquo;re here to help.
        </p>

        <p className="contact-or">Call or message us directly</p>

        <div className={`contact-cards cards-${channels.length}`}>
          {channels.map((channel) => (
            <ContactMethodCard
              key={channel.id}
              channel={channel}
              expanded={channel.id === "telephone" ? active === "telephone" : undefined}
              onActivate={(id) => setActive((current) => (id === "telephone" && current === "telephone" ? null : id))}
            />
          ))}
        </div>

        <div id="contact-detail" className="contact-detail" aria-live="polite">
          {activeChannel?.id === "telephone" ? (
            <ul>
              {phones.map((phone) => (
                <li key={phone.tel}>
                  <a href={`tel:${phone.tel}`}>Call {phone.display}</a>
                  <CopyButton value={phone.display} label={`telephone number ${phone.display}`} />
                </li>
              ))}
            </ul>
          ) : null}
          {activeChannel && activeChannel.id !== "telephone" && activeChannel.value ? (
            <p>
              {activeChannel.id === "email" ? "Email address: " : `If ${activeChannel.label} does not open, use this number: `}
              <strong>{activeChannel.value}</strong>
              <CopyButton value={activeChannel.value} label={activeChannel.label === "Email" ? "email address" : `${activeChannel.label} number`} />
            </p>
          ) : null}
        </div>

        <hr className="contact-divider" />

        <p className="contact-numbers">
          {phones.map((phone, index) => (
            <span key={phone.tel}>
              {index > 0 ? " · " : ""}
              <a href={`tel:${phone.tel}`}>{phone.display}</a>
            </span>
          ))}
        </p>
        <p className="contact-location">{hotel.locationLine}</p>
        <p className="contact-facebook">
          <a href={facebook.messengerUrl} target="_blank" rel="noopener noreferrer">
            Message us on Facebook Messenger
          </a>
          {" · "}
          <a href={facebook.profileUrl} target="_blank" rel="noopener noreferrer">
            Our Facebook page
          </a>
        </p>
      </div>
    </section>
  );
}
