import styles from "./shape.module.css"

export function Shape() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.main} />
      <div className={styles.left} />
      <div className={styles.right} />
      <div className={styles.low} />
      <div className={styles.high} />
      <div className={styles.tiny} />
    </div>
  )
}
