import { toMapHref, toTelHref } from "@utils/contact-links";
import GoogleMapEmbed from "./GoogleMapEmbed";
import styles from "./OfficeBlock.module.scss";

export default function OfficeBlock({ office, stacked = false }) {
  const mapQuery = office.mapQuery || office.address;

  return (
    <section className={stacked ? styles.officeStacked : styles.officeBlock}>
      <div>
        <h2 className={styles.officeName}>{office.name}</h2>
        <dl className={styles.details}>
          {office.phone && (
            <div>
              <dt>電話</dt>
              <dd>
                <a href={toTelHref(office.phone)}>{office.phone}</a>
              </dd>
            </div>
          )}
          {office.email && (
            <div>
              <dt>電子郵件</dt>
              <dd>
                <a href={`mailto:${office.email}`}>{office.email}</a>
              </dd>
            </div>
          )}
          {office.fax && (
            <div>
              <dt>傳真</dt>
              <dd>{office.fax}</dd>
            </div>
          )}
          <div>
            <dt>地址</dt>
            <dd>
              {office.address}
              <br />
              <a
                href={toMapHref(mapQuery)}
                target="_blank"
                rel="noopener noreferrer"
              >
                在 Google 地圖開啟
              </a>
            </dd>
          </div>
        </dl>
      </div>
      <GoogleMapEmbed query={mapQuery} title={`${office.name}地圖`} />
    </section>
  );
}
