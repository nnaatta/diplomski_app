import React from 'react';
import './VjerskiObjekti.css';
import { useTranslation } from 'react-i18next';
import { FaLocationDot } from 'react-icons/fa6';
import ImageSlider from '../../components/ImageSlider';
import Seo from '../../components/Seo';

import svPantelejmon1 from '../../assets/vjerskiObjekti/crkvaSvPantelejmon1.jpg';
import svPantelejmon2 from '../../assets/vjerskiObjekti/svPantelejmon2.jpg';
import dzimrije1 from '../../assets/vjerskiObjekti/dzimrije1.jpg';
import pjenovac1 from '../../assets/vjerskiObjekti/pjenovac3.jpg';
import pjenovac2 from '../../assets/vjerskiObjekti/pjenovac2.jpg';
import nevacka1 from '../../assets/vjerskiObjekti/nevacka1.jpg';

/*
  ID-jevi ostaju isti kao u starim prevodima (1–4),
  a novi objekti su 5, 6 i 7.
  Redoslijed prikaza na stranici određuje niz `grupe` ispod.
*/
const objektiPodaci = {
  1: { lokacija: 'https://maps.app.goo.gl/X4MTff3phK3ddrYDA' },   // Sv. Pantelejmon
  2: { lokacija: null },                                          // Džimrije — dodaj pravi link
  3: { lokacija: 'https://maps.app.goo.gl/ijHAYhUNMDDMyAhC9' },   // Pjenovac
  4: { lokacija: 'https://maps.app.goo.gl/FFbC9CMnhxKsTKqs7' },   // Nevačka
  5: { lokacija: null },                                          // Podžeplje
  6: { lokacija: null },                                          // Gođenje
  7: { lokacija: null },                                          // Rubinići
};

const grupe = [
  { kljuc: 'pravoslavni', naslovKey: 'grupa_pravoslavni', ids: [1, 3, 2], tip: 'pravoslavni' },
  { kljuc: 'islamski',    naslovKey: 'grupa_islamski',    ids: [4, 5, 6, 7], tip: 'islamski' },
];

// Galerija — sve slike koje trenutno postoje
const galerija = [
  { slika: svPantelejmon1, altKey: 'objekat_1_alt_1' },
  { slika: svPantelejmon2, altKey: 'objekat_1_alt_2' },
  { slika: pjenovac1,      altKey: 'objekat_3_alt_1' },
  { slika: pjenovac2,      altKey: 'objekat_3_alt_2' },
  { slika: dzimrije1,      altKey: 'objekat_2_alt_1' },
  { slika: nevacka1,       altKey: 'objekat_4_alt_1' },
];

function VjerskiObjekti() {
  const { t } = useTranslation();

  const slajdovi = galerija.map((s) => ({
    slika: s.slika,
    opis: t(`vjerski_objekti.${s.altKey}`),
  }));

  return (
    <section className="vo">
      <Seo
        title={t('vjerski_objekti.meta_title')}
        description={t('vjerski_objekti.meta_description')}
      />

      {/* ===== HERO ===== */}
      <div className="vo__hero">
        <h1 className="vo__hero-naslov">{t('vjerski_objekti.hero_naslov')}</h1>
        <p className="vo__hero-podnaslov">{t('vjerski_objekti.hero_podnaslov')}</p>
      </div>

      {/* ===== UVOD ===== */}
      <div className="vo__uvod">
        <h2 className="vo__uvod-naslov">{t('vjerski_objekti.uvod_naslov')}</h2>
        <p className="vo__uvod-tekst">{t('vjerski_objekti.uvod_tekst')}</p>
      </div>

      {/* ===== OBJEKTI — tekstovi jedan ispod drugog ===== */}
      <div className="vo__lista">
        {grupe.map((g) => (
          <div key={g.kljuc} className={`vo__grupa vo__grupa--${g.tip}`}>
            <h2 className="vo__grupa-naslov">{t(`vjerski_objekti.${g.naslovKey}`)}</h2>

            {g.ids.map((id) => {
              const lokacija = objektiPodaci[id].lokacija;
              return (
                <article key={id} className="vo__objekat">
                  <span className="vo__bedz">{t(`vjerski_objekti.objekat_${id}_tip`)}</span>
                  <h3 className="vo__objekat-naziv">{t(`vjerski_objekti.objekat_${id}_naziv`)}</h3>
                  <p className="vo__objekat-opis">{t(`vjerski_objekti.objekat_${id}_opis`)}</p>
                  {lokacija && (
                    <a
                      href={lokacija}
                      target="_blank"
                      rel="noreferrer"
                      className="vo__objekat-lokacija"
                    >
                      <FaLocationDot /> {t('vjerski_objekti.pogledaj_na_mapi')}
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        ))}
      </div>

      {/* ===== GALERIJA ===== */}
      <div className="vo__galerija">
        <h2 className="vo__galerija-naslov">{t('vjerski_objekti.galerija_naslov')}</h2>
        <div className="vo__galerija-slider">
          <ImageSlider slajdovi={slajdovi} visina="520px" interval={5000} />
        </div>
      </div>
    </section>
  );
}

export default VjerskiObjekti;