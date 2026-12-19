import styles from "./SectionTitle.module.scss";

// 用原生標題：Joy Typography 的樣式會蓋過 SCSS module 的字級與間距
export default function SectionTitle({ children, className = "" }) {
  return (
    <h2 className={`${styles.sectionTitle} ${className}`.trim()}>{children}</h2>
  );
}
