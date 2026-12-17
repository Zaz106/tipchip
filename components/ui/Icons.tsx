/**
 * Every icon on the site comes from Lucide (lucide.dev), through this file only.
 * All are decorative (aria-hidden): meaning is always carried by nearby text.
 *
 * `size` is in design px at 1920 and is rendered in rem through the global `.icon`
 * class, so icons scale above 1920 like everything else, and a module can resize
 * one with a plain CSS rule.
 */
import {
  ArrowRight,
  BadgeCheck,
  Check,
  HandCoins,
  IdCard,
  Lock,
  Mail,
  Menu,
  MessageCircle,
  QrCode,
  ShieldCheck,
  X,
  type LucideIcon,
} from "lucide-react";

type Props = { size?: number; className?: string };

function sized(Icon: LucideIcon, defaultSize = 20) {
  function SizedIcon({ size = defaultSize, className }: Props) {
    return (
      <Icon
        aria-hidden="true"
        focusable="false"
        className={["icon", className].filter(Boolean).join(" ")}
        style={{ ["--icon" as string]: `${size / 16}rem` }}
      />
    );
  }
  SizedIcon.displayName = `${Icon.displayName ?? "Lucide"}Icon`;
  return SizedIcon;
}

export const ArrowIcon = sized(ArrowRight, 18);
export const VerifiedIcon = sized(BadgeCheck, 14);
export const TickIcon = sized(Check);
export const RandIcon = sized(HandCoins);
export const BadgeIcon = sized(IdCard);
export const LockIcon = sized(Lock);
export const MailIcon = sized(Mail);
export const MenuIcon = sized(Menu, 22);
export const WhatsAppIcon = sized(MessageCircle);
export const QrIcon = sized(QrCode, 64);
export const ShieldIcon = sized(ShieldCheck);
export const CloseIcon = sized(X, 22);
