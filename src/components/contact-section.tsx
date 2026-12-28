"use client";

import { useEffect, useRef, useState } from "react";
import { ContactMethodCard } from "@/components/contact-method-card";
import { CopyButton } from "@/components/copy-button";
import { ReservationInquiryForm, type Phone } from "@/components/reservation-inquiry-form";
import { facebook, hotel } from "@/content/site";
import type { Channel, ChannelId } from "@/lib/contact";

/** The primary contact destination: reservation inquiry plus direct Viber, WhatsApp, email and telephone. */
export function ContactSection({ channels, phones, publicEmail }: { channels: Channel[]; phones: Phone[]; publicEmail: string | null }) {
  const details = useRef<HTMLDetailsElement>(null);
  const [formOpened, setFormOpened] = useState(false);
  const [active, setActive] = useState<ChannelId | null>(null);

  // Primary CTAs link to /contact#inquiry: open the inline form when that hash is present.
  useEffect(() => {
    function openFromHash() {
      if (window.location.hash === "#inquiry" && details.current) {
        if (!details.current.open) {
          details.current.open = true;
        }
        setFormOpened(true);
        details.current.scrollIntoView({ block: "start" });
        requestAnimationFrame(() => {
          details.current?.querySelector<HTMLElement>(".inquiry-panel h3")?.focus({ preventScroll: true });
        });
      }
    }
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  useEffect(() => {
    if (formOpened && window.location.hash === "#inquiry") {
      details.current?.querySelector<HTMLElement>(".inquiry-panel h3")?.focus({ preventScroll: true });
    }
  }, [formOpened]);

  const activeChannel = channels.find((channel) => channel.id === active) ?? null;

  return (
    <section className="contact-section" aria-labelledby="contact-heading">
      <div className="contact-inner">
        <p className="contact-eyebrow">We look forward to welcoming you</p>
        <h2 id="contact-heading">Let&rsquo;s Plan Your Stay</h2>
        <p className="contact-lede">
          Whether you&rsquo;re planning your Himalayan adventure or already on the trail, we&rsquo;re here to help.
        </p>

        <details
          id="inquiry"
          ref={details}
          className="inquiry-disclosure"
          onToggle={(event) => {
            if (event.currentTarget.open) setFormOpened(true);
          }}
        >
          <summary className="button button-primary">Send Reservation Inquiry</summary>
          <div className="inquiry-panel">{formOpened ? <ReservationInquiryForm phones={phones} email={publicEmail} /> : null}</div>
        </details>

        <p className="contact-or">Or connect with us directly</p>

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
