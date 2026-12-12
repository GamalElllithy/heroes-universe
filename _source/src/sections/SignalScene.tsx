import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '@/i18n';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/** SCENE 03 — THE SIGNAL. Full red band: the brand statement, then the room. */
export function SignalScene() {
  const { t } = useLang();
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reduced) return;
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.js-sg-line', { yPercent: 108, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: '.js-sg-title', start: 'top 84%' } });
      gsap.fromTo('.js-sg-img', { clipPath: 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'power4.inOut',
          scrollTrigger: { trigger: '.js-sg-img', start: 'top 82%' } });
      gsap.fromTo('.js-sg-copy', { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: 'power2.out',
          scrollTrigger: { trigger: '.js-sg-copy', start: 'top 88%' } });
      gsap.fromTo('.js-sg-pillar', { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power2.out',
          scrollTrigger: { trigger: '.js-sg-pillar', start: 'top 92%' } });
      gsap.to('.js-sg-fade', {
        opacity: 1, ease: 'none',
        scrollTrigger: { trigger: el, start: 'bottom 92%', end: 'bottom 45%', scrub: true }
      });
    }, el);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="scene-03" data-scene="03" ref={root}
      className="relative overflow-hidden bg-[#C4271F] text-ivory grain">
      <div aria-hidden className="pointer-events-none absolute inset-0 halftone opacity-25" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(0,0,0,.34),transparent_60%)]" />

      {/* marquee strip */}
      <div className="relative border-y border-ink/25 bg-ink/85 py-3">
        <div className="marquee marquee-slow" dir="ltr">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="whitespace-nowrap px-6 font-display text-[13px] uppercase tracking-[0.34em] text-ivory/70">
              {t('s3.strip')}
            </span>
          ))}
        </div>
      </div>

      <div className="shell relative py-20 md:py-28">
        <p className="scene-tag js-sg-copy"><b>03</b> {t('rail.s3')}</p>

        <h2 className="js-sg-title display kicker-xl mt-8 max-w-5xl">
          <span className="mask-line"><span className="js-sg-line block">{t('s3.title1')}</span></span>
          <span className="mask-line"><span className="js-sg-line block text-ink">{t('s3.title2')}</span></span>
        </h2>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          <div>
            <p className="js-sg-copy max-w-xl text-[15px] leading-relaxed text-ivory/85 md:text-[17px] md:leading-[1.75]">
              {t('s3.body')}
            </p>
            <dl className="mt-10 grid gap-6 border-t border-ink/25 pt-8 sm:grid-cols-3">
              {(['1', '2', '3'] as const).map((n) => (
                <div key={n} className="js-sg-pillar">
                  <dt className="font-ui text-[10px] uppercase tracking-[0.24em] text-ink/70">
                    {t(`s3.p${n}t` as never)}
                  </dt>
                  <dd className="mt-2 text-[13px] leading-relaxed text-ivory/80">{t(`s3.p${n}b` as never)}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="js-sg-img relative overflow-hidden rounded-[24px] border border-ivory/20 rail-card-shadow">
            <img src="/images/space/g-room.webp" alt="" width={1200} height={900} loading="lazy" decoding="async"
              className="aspect-[4/3] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 font-ui text-[10px] uppercase tracking-[0.28em] text-ivory/80">
              HEROES HQ · NOVA CITY
            </figcaption>
          </figure>
        </div>
      </div>

      <div aria-hidden className="js-sg-fade pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent opacity-0" />
    </section>
  );
}
