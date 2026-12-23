"use client"

import { motion } from "framer-motion"
import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"
import { useInView } from "react-intersection-observer"
import styles from "./contact.module.css"

const ContactSvg = dynamic(() => import("./ContactSvg"), { ssr: false })

const Contact = () => {
  const form = useRef<HTMLFormElement | null>(null)
  const { ref, inView } = useInView({ threshold: 0.01 })

  const [success, setSuccess] = useState(false)
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)
  const [startTime, setStartTime] = useState<number>(Date.now())
  const [lastSent, setLastSent] = useState<number>(0)

  useEffect(() => {
    setStartTime(Date.now())
  }, [])

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!form.current) return

    setLoading(true)

    const now = Date.now()
    const botField = (
      form.current.elements.namedItem("bot_field") as HTMLInputElement
    )?.value
    if (botField) {
      setLoading(false)
      return
    }

    if (now - startTime < 2000) {
      setLoading(false)
      return
    }

    if (now - lastSent < 30000) {
      alert("Подождите немного перед повторной отправкой.")
      setLoading(false)
      return
    }

    const message = (
      form.current.elements.namedItem("user_message") as HTMLTextAreaElement
    )?.value

    if (message.length > 1000) {
      alert("Сообщение слишком длинное.")
      setLoading(false)
      return
    }

    if (/https?:\/\//i.test(message)) {
      alert("Ссылки запрещены в сообщении.")
      setLoading(false)
      return
    }

    const name = (
      form.current.elements.namedItem("user_name") as HTMLInputElement
    )?.value

    const email = (
      form.current.elements.namedItem("user_email") as HTMLInputElement
    )?.value

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_name: name,
          user_email: email,
          user_message: message
        })
      })

      if (!response.ok) {
        throw new Error("Ошибка сети или сервера")
      }
      setSuccess(true)
      setError(false)
      form.current.reset()
      setLastSent(now)
    } catch (err) {
      console.error("Ошибка при отправке:", err)
      setError(true)
      setSuccess(false)
    }

    setLoading(false)
  }

  return (
    <div className={styles.contact} ref={ref}>
      <div className={styles.cSection}>
        <form
          method="post"
          ref={form}
          onSubmit={sendEmail}
          className={styles.foam}
        >
          <input
            type="text"
            name="bot_field"
            autoComplete="off"
            className={styles.hidden}
            tabIndex={-1}
          />

          <h1 className={styles.cTitle}>
            Связаться со мной
          </h1>

          <div className={styles.formItem}>
            <label htmlFor="user_name" className={styles.label}>
              Имя
            </label>
            <input
              type="text"
              name="user_name"
              id="user_name"
              placeholder="Иван Иванов"
              className={styles.input}
              required
            />
          </div>

          <div className={styles.formItem}>
            <label htmlFor="user_email" className={styles.label}>
              Почта
            </label>
            <input
              type="email"
              name="user_email"
              id="user_email"
              placeholder="ivan@example.com"
              className={styles.input}
              required
            />
          </div>

          <div className={styles.formItem}>
            <label htmlFor="user_message" className={styles.label}>
              Сообщение
            </label>
            <textarea
              rows={10}
              name="user_message"
              id="user_message"
              placeholder="Напишите сообщение..."
              className={styles.textarea}
              maxLength={1000}
              required
            />
          </div>

          <div className={styles.submitRow}>
            <button
              type="submit"
              className={styles.formButton}
              disabled={loading}
            >
              {loading ? "Отправка..." : "Отправить"}
            </button>
          </div>

          {success && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={styles.feedback}
            >
              ✅ Сообщение успешно отправлено!
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={styles.feedback}
            >
              ❌ Произошла ошибка при отправке.
            </motion.div>
          )}
        </form>
      </div>

      <div className={styles.cSectionRight} aria-hidden="true">
        {inView && <ContactSvg />}
      </div>
    </div>
  )
}

export default Contact
