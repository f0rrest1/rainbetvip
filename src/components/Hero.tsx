"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Umbrella } from "@/components/Umbrella";
import { defaultSiteSettings } from "@/lib/defaultSettings";
import styles from "@/app/home.module.css";

const defaults = defaultSiteSettings.heroContent;
const defaultBoxIds = (defaultSiteSettings.floatingBoxes ?? []).map((box) => box.id);

export default function Hero() {
  const [hero, setHero] = useState(defaults);
  const [boxes, setBoxes] = useState(defaultSiteSettings.floatingBoxes ?? []);

  useEffect(() => {
    const fetchHeroSettings = async () => {
      try {
        const response = await fetch('/api/settings');
        if (response.ok) {
          const data = await response.json();
          if (data.success && data.data) {
            if (data.data.heroContent) setHero(data.data.heroContent);
            if (data.data.floatingBoxes) setBoxes(data.data.floatingBoxes);
          }
        }
      } catch (error) {
        console.error('Error fetching hero settings:', error);
      }
    };

    fetchHeroSettings();
  }, []);

  // The headline already states the default offer, so only show text and offers the admin panel adds to it
  const notes = [
    hero.statusBadge !== defaults.statusBadge && hero.statusBadge,
    hero.bonusMessage !== defaults.bonusMessage && hero.bonusMessage,
  ].filter(Boolean);
  const extraBoxes = boxes.filter((box) => box.visible && !defaultBoxIds.includes(box.id));

  return (
    <section className={styles.hero}>
      <div className={`${styles.wrap} ${styles.heroGrid}`}>
        <div className={styles.heroText}>
          <h1 className={styles.heroTitle}>
            <span>{hero.mainHeading}</span> <span className={styles.heroTitleEnd}>{hero.subHeading}</span>
          </h1>
          <p className={styles.heroLead}>{hero.description}</p>
          {notes.map((note) => (
            <p key={String(note)} className={styles.heroNote}>{note}</p>
          ))}
          {extraBoxes.length > 0 && (
            <ul className={styles.heroOffers}>
              {extraBoxes.map((box) => (
                <li key={box.id}>
                  <strong>{box.title}</strong> {box.description}
                </li>
              ))}
            </ul>
          )}
          <div className={styles.heroActions}>
            <a
              href="https://rainbet.com/?r=frost"
              target="_blank"
              rel="sponsored nofollow noreferrer"
              className={styles.button}
            >
              Visit Rainbet Casino
            </a>
            <Link href="/news" className={styles.textLink}>
              Latest gaming news
            </Link>
          </div>
          <p className={styles.heroTerms}>
            18+ only. Rainbet is <Link href="#before-you-sign-up">not available in every country</Link>.
          </p>
        </div>
        <Umbrella className={styles.umbrella} />
      </div>
    </section>
  );
}
