import React, { useState, useEffect, useCallback, useRef } from 'react';
import './VjerskiObjekti.css';
import { useTranslation } from 'react-i18next';
import { FaLocationDot, FaXmark, FaChevronLeft, FaChevronRight } from 'react-icons/fa6';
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
  { kljuc: 'pravoslavni', naslovKey: 'grupa_pravoslavni', ids: [1, 3, 2] },
  { kljuc: 'islamski',    naslovKey: 'grupa_islamski',    ids: [4, 5, 6, 7] },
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

  const slike = galerija.map((s) => ({
    slika: s.slika,
    opis: t(`vjerski_objekti.${s.altKey}`),
  }));

  // ===== LIGHTBOX =====
  const [otvorena, setOtvorena] = useState(null); // indeks slike ili null
  const zatvoriRef = useRef(null);
  const posljednjiThumbRef = useRef(null);
  const touchStartX = useRef(null);

  const zatvori = useCallback(() => {
    setOtvorena(null);
    if (posljednjiThumbRef.current) posljednjiThumbRef.current.focus();
  }, []);

  const sljedeca = useCallback(
    () => setOtvorena((i) => (i === null ? i : (i + 1) % slike.length)),
    [slike.length]
  );
  const prethodna = useCallback(
    () => setOtvorena((i) => (i === null ? i : (i - 1 + slike.length) % slike.length)),
    [slike.length]
  );

  useEffect(() => {
    if (otvorena === null) return undefined;

    const onKey = (e) => {
      if (e.key === 'Escape') zatvori();
      if (e.key === 'ArrowRight') sljedeca();
      if (e.key === 'ArrowLeft') prethodna();
    };

    const staroOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    if (zatvoriRef.current) zatvoriRef.current.focus();

    return () => {
      document.body.style.overflow = staroOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [otvorena, zatvori, sljedeca, prethodna]);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const razlika = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(razlika) > 50) {
      if (razlika < 0) sljedeca();
      else prethodna();
    }
    touchStartX.current = null;
  };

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

      

      {/* ===== OBJEKTI ===== */}
      <div className="vo__lista">
        {grupe.map((g) => (
          <div key={g.kljuc} className={`vo__grupa vo__grupa--${g.kljuc}`}>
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

      {/* ===== GALERIJA — grid ===== */}
      <div className="vo__galerija">
        <h2 className="vo__galerija-naslov">{t('vjerski_objekti.galerija_naslov')}</h2>
        <div className="vo__grid">
          {slike.map((s, i) => (
            <button
              key={i}
              type="button"
              className="vo__grid-stavka"
              onClick={(e) => {
                posljednjiThumbRef.current = e.currentTarget;
                setOtvorena(i);
              }}
              aria-label={s.opis}
            >
              <img src={s.slika} alt={s.opis} loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      {/* ===== LIGHTBOX ===== */}
      {otvorena !== null && (
        <div
          className="vo__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={slike[otvorena].opis}
          onClick={zatvori}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button
            type="button"
            ref={zatvoriRef}
            className="vo__lightbox-dugme vo__lightbox-zatvori"
            onClick={(e) => { e.stopPropagation(); zatvori(); }}
            aria-label={t('vjerski_objekti.zatvori')}
          >
            <FaXmark />
          </button>

          {slike.length > 1 && (
            <button
              type="button"
              className="vo__lightbox-dugme vo__lightbox-prethodna"
              onClick={(e) => { e.stopPropagation(); prethodna(); }}
              aria-label={t('vjerski_objekti.prethodna')}
            >
              <FaChevronLeft />
            </button>
          )}

          <figure className="vo__lightbox-figura" onClick={(e) => e.stopPropagation()}>
            <img
              key={otvorena}
              src={slike[otvorena].slika}
              alt={slike[otvorena].opis}
              className="vo__lightbox-slika"
            />
            <figcaption className="vo__lightbox-opis">
              {slike[otvorena].opis}
              <span className="vo__lightbox-brojac">
                {otvorena + 1} / {slike.length}
              </span>
            </figcaption>
          </figure>

          {slike.length > 1 && (
            <button
              type="button"
              className="vo__lightbox-dugme vo__lightbox-sljedeca"
              onClick={(e) => { e.stopPropagation(); sljedeca(); }}
              aria-label={t('vjerski_objekti.sljedeca')}
            >
              <FaChevronRight />
            </button>
          )}
        </div>
      )}
    </section>
  );
}

export default VjerskiObjekti;