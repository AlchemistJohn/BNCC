import Image from "next/image";
import Link from "next/link";
import styles from "./entry.module.css";

export default function EntryPage() {
  return (
    <main className={styles.entry}>
      <Image
        src="/landing/skyline.webp"
        alt=""
        fill
        preload
        unoptimized
        className={styles.skyline}
      />
      <Image
        src="/landing/logo.webp"
        alt="BNCC Inc. Consulting"
        width={480}
        height={320}
        className={styles.logo}
        preload
      />
      <h1>
        Let <span>data</span> lead
        <br />
        the way.
      </h1>
      <Link href="/home">Request a Consultation</Link>
    </main>
  );
}
