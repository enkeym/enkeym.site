"use client"

import dynamic from "next/dynamic"
import Image from "next/image"
import { useState } from "react"
import { useInView } from "react-intersection-observer"
import styles from "./services.module.css"

const ModelCanvasSwitcher = dynamic(() => import("./ModelCanvasSwitcher"), { ssr: false })

type Service = {
  id: number
  img: string
  title: string
  desc: string
}

const services: Service[] = [
  {
    id: 1,
    img: "/service1.svg",
    title: "Веб приложения",
    desc: "Лендинги, Корпоративные сайты, Веб-приложения, Интернет-магазины, Формы, Интеграции с API"
  },
  {
    id: 2,
    img: "/service2.svg",
    title: "Умные боты",
    desc: "Сервисные, E-commerce, Боты с AI, Боты-ассистенты, Интерактивные, Нотификационные, Боты для воронок продаж"
  },
  {
    id: 3,
    img: "/service3.svg",
    title: "Дизайн интерфейсов",
    desc: "Web UI (лендинги, SPA, e-commerce), Дизайн админок и дашбордов, Адаптивный и интерактивный дизайн"
  }
]

const Services = () => {
  const [currentServiceId, setCurrentServiceId] = useState<number>(1)

  const { ref, inView } = useInView({
    triggerOnce: true,
    rootMargin: "100px 0px"
  })

  return (
    <div className={styles.services}>
      <div className={`${styles.sSection} ${styles.left}`}>
        <h1 className={styles.sTitle}>
          Что разрабатываю?
        </h1>

        <div className={styles.serviceList}>
          {services.map((service) => (
            <div
              key={service.id}
              className={`${styles.service} ${
                currentServiceId === service.id ? styles.active : ""
              }`}
              onClick={() => setCurrentServiceId(service.id)}
            >
              <div
                className={`${styles.serviceIcon} ${
                  styles[`icon${service.id}`]
                }`}
              >
                <Image
                  src={service.img}
                  alt={service.title}
                  width={48}
                  height={30}
                  loading="lazy"
                />
              </div>
              <div className={styles.serviceInfo}>
                <h2>{service.title}</h2>
                <h3>{service.desc}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div ref={ref} className={`${styles.sSection} ${styles.right}`}>
        {inView && <ModelCanvasSwitcher id={currentServiceId} />}
      </div>
    </div>
  )
}

export default Services
