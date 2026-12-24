"use client"

import { useState } from "react"
import Image from "next/image"
import { TypeAnimation } from "react-type-animation"
import styles from "./hero.module.css"

const greeting = "Кря! Я помогаю Никите искать ошибки в коде."
const hint = "Листай вниз — там можно покрутить 3D-модели."
const pauseMs = 3500

export function Speech() {
  const [landed, setLanded] = useState(false)

  return (
    <div className={styles.bubbleContainer}>
      <div className={styles.bubble} data-landed={landed}>
        {landed && (
          <TypeAnimation
            sequence={[greeting, pauseMs, hint, pauseMs]}
            wrapper="span"
            speed={55}
            deletionSpeed={85}
            repeat={Infinity}
          />
        )}
      </div>
      <div
        className={styles.flight}
        onAnimationEnd={() => setLanded(true)}
      >
        <Image
          src="/duck.svg"
          alt="Резиновая уточка"
          width={144}
          height={132}
          className={styles.duck}
          loading="eager"
        />
      </div>
    </div>
  )
}
