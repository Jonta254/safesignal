import Link from "next/link";
import { Brand } from "@/components/brand";
import styles from "./recovery.module.css";

export default function NotFound() {
  return <main className={styles.shell}>
    <Brand />
    <section className={styles.panel} aria-labelledby="missing-heading">
      <p className={styles.eyebrow}>Page not found</p>
      <h1 id="missing-heading">The link is unavailable</h1>
      <p>Return to the local check-in or dashboard to review your session. This page cannot confirm its current status.</p>
      <aside className={styles.notice}>SafeSignal is a local preview, not a monitored safety service.</aside>
      <div className={styles.actions}>
        <Link className={styles.primary} href="/checkin">Review local check-in</Link>
        <Link href="/dashboard">Open dashboard</Link>
        <Link href="/">Return home</Link>
      </div>
    </section>
  </main>;
}
