"use client";

import { useState, type CSSProperties } from "react";
import { BIZ_UDMincho, Murecho } from "next/font/google";
import Link from "next/link";
import styles from "./Header.module.css";

const fontBiz = BIZ_UDMincho({ subsets: ["latin"], weight: ["400"] });
const fontMurecho = Murecho({ subsets: ["latin"], weight: ["500", "700"] });

export type HeaderNavItem = {
  label: string;
  href: string;
};

export type HeaderProps = {
  /** 下線位置。先頭を0として指定し、-1で非表示 */
  activeIndex?: number;
  /** アクティブリンク下線の色 */
  underlineColor?: string;
  /** お問い合わせボタンの背景色 */
  contactButtonColor?: string;
  /** お問い合わせボタンのホバー色 */
  contactButtonHoverColor?: string;
  /** ヘッダーを画面上部に固定するか */
  fixed?: boolean;
  navItems?: HeaderNavItem[];
  logoSrc?: string | null;
  contactHref?: string;
  mobilePhone?: string;
  landlinePhone?: string;
};

const defaultNavItems: HeaderNavItem[] = [
  { label: "トップ", href: "/" },
  { label: "個人・ご家族の方へ", href: "/personal" },
  { label: "法人・福祉関係者の方へ", href: "/hojin" },
  { label: "居宅支援事業所コネクト", href:"/connect" },
  { label: "会社概要", href: "/company-profile" },
];

export default function Header({
  activeIndex = -1,
  underlineColor = "#0b326f",
  contactButtonColor = "#0b326f",
  contactButtonHoverColor = "#174a87",
  fixed = true,
  navItems = defaultNavItems,
  logoSrc = "/Icons/Header.svg",
  contactHref = "/reservation",
  mobilePhone = "090-4483-6089",
  landlinePhone = "072-766-3998",
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const customColors = {
    "--underline-color": underlineColor,
    "--contact-color": contactButtonColor,
    "--contact-hover-color": contactButtonHoverColor,
  } as CSSProperties;

  return (
    <header
      className={[
        styles.header,
        fixed ? styles.fixed : "",
        fontBiz.className,
      ].join(" ")}
      style={customColors}
    >
      <div className={styles.inner}>
        <Link
          className={styles.brand}
          href="/"
          onClick={() => setIsMenuOpen(false)}
        >
          {logoSrc && (
            <img
              className={styles.logo}
              src={logoSrc}
              alt=""
              width={52}
              height={52}
            />
          )}
          <span className={styles.brandText}>
            <strong>株式会社プロジェクトホープ</strong>
            <small>住まいと暮らしの工務店</small>
          </span>
        </Link>

        <nav
          className={[
            styles.navigation,
            isMenuOpen ? styles.navigationOpen : "",
          ].join(" ")}
          aria-label="メインナビゲーション"
        >
          <div className={styles.navLinks}>
            {navItems.map((item, index) => (
              <Link
                className={[
                  styles.navLink,
                  index === activeIndex ? styles.active : "",
                ].join(" ")}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                key={item.href + item.label}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className={[styles.phoneNumbers, fontMurecho.className].join(" ")}>
            <PhoneNumber label="携帯電話" number={mobilePhone} mobile />
            <PhoneNumber label="固定電話" number={landlinePhone} />
            <small>受付時間 9:00〜18:00（年中無休）</small>
          </div>

          <Link
            className={styles.contactButton}
            href={contactHref}
            onClick={() => setIsMenuOpen(false)}
          >
            <MailIcon />
            <span>お問い合わせ</span>
          </Link>
        </nav>

        <button
          className={styles.menuButton}
          type="button"
          aria-label={isMenuOpen ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

    </header>
  );
}

function MailIcon() {
  return (
    <svg
      aria-hidden="true"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m3 6 9 7 9-7" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      aria-hidden="true"
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>
    </svg>
  );
}

function PhoneNumber({ label, number, mobile = false }: {
  label: string;
  number: string;
  mobile?: boolean;
}) {
  const digits = number.replace(/[^0-9]/g, "");
  return (
    <div className={styles.phoneRow}>
      {mobile ? <MobileIcon /> : <PhoneIcon />}
      <span className={styles.phoneLabel}>{label}</span>
      {/^0[0-9-]+$/.test(number) && (digits.length === 10 || digits.length === 11) ? (
        <a href={`tel:${digits}`} aria-label={`${label} ${number}`}>{number}</a>
      ) : <span className={styles.phoneValue}>{number}</span>}
    </div>
  );
}

function MobileIcon() {
  return (
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="6" y="2" width="12" height="20" rx="2" ry="2"/>
      <path d="M12 18h.01"/>
    </svg>
  );
}
