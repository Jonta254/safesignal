"use client";
import Link from "next/link";
import { Brand } from "@/components/brand";
import styles from "./recovery.module.css";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className={styles.shell}>
    <Brand />
    <section className={styles.panel} aria-labelledby="recovery-heading">
      <p className={styles.eyebrow}>Local preview · page unavailable</p>
      <h1 id="recovery-heading">This page could not load</h1>
      <p>Check your connection and try again. This error screen cannot confirm an active check-in or whether your previous record was saved.</p>
      <aside className={styles.notice}>SafeSignal does not contact supervisors or emergency services. Follow your established safety procedure and contact your designated person directly if needed.</aside>
      <div className={styles.actions}>
        <button className={styles.primary} onClick={reset}>Try again</button>
        <Link href="/checkin">Review local check-in</Link>
        <Link href="/">Return home</Link>
      </div>
    </section>
  </main>;
}
