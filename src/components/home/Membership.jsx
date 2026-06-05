import { useRef } from 'react';
import { REDUCED, gsap, ScrollTrigger, useGSAP } from '../../lib/motion.js';

const PLANS = [
  {
    name: 'Customer',
    price: 'Shop',
    note: 'Wishlist, cart sync and order tracking.',
    t: '-5deg',
  },
  {
    name: 'Retailer',
    price: 'Sell',
    note: 'Your own store page, bundles and reviews.',
    t: '3deg',
    popular: true,
  },
  {
    name: 'Assistant',
    price: 'Ask',
    note: 'Search, add to cart and order by voice.',
    t: '6deg',
  },
];

export default function Membership() {
  const titleRef = useRef(null);
  const bodyRef = useRef(null);
  const plansRef = useRef(null);

  // Spec 4.6: plans rise and straighten once. `scope` is the .plans element.
  useGSAP(
    (_, contextSafe) => {
      if (REDUCED) return;
      const plans = gsap.utils.toArray('.plan', plansRef.current);
      gsap.set(plans, { opacity: 0, y: 120, rotation: (i) => (i - 1) * -8 });
      ScrollTrigger.create({
        trigger: plansRef.current,
        start: 'top 80%',
        once: true,
        onEnter: contextSafe(() =>
          gsap.to(plans, { opacity: 1, y: 0, rotation: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1, clearProps: 'transform,opacity' }),
        ),
      });
    },
    { scope: plansRef },
  );

  return (
    <section
      className="my-6 lg:my-14 membership grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-center gap-[40px] py-[clamp(64px,12vh,140px)] [@media(width<=820px)]:grid-cols-[minmax(0,1fr)] [@media(width<=820px)]:py-[var(--section-y)] w-[min(100%_-_2_*_var(--gutter),var(--max))] mx-auto"
      id="membership"
    >
      <div>
        <svg className="mb-[16px] h-[28px] w-[28px]" aria-hidden="true">
          <use href="/home/sprite.svg#i-stamp" />
        </svg>
        <h2 className="split text-[length:var(--fs-h2)] font-medium leading-[1.04] tracking-[-0.035em] text-balance" ref={titleRef}>
          <span className="w inline-block">Join DiObral</span>
        </h2>
        <p className="reveal mt-[22px] max-w-[44ch] text-[length:var(--fs-body)] text-[color:var(--muted)]" ref={bodyRef}>
          Sign up to shop, save a wishlist and track orders, or join as a retailer and open your
          store.
        </p>
      </div>
      <div
        className="flex justify-center py-[30px] [@media(560px<width<=820px)]:pt-[48px] [@media(560px<width<=820px)]:pb-[16px] [@media(width<=560px)]:flex-col [@media(width<=560px)]:items-center [@media(width<=560px)]:gap-[10px] [@media(width<=560px)]:pt-[12px] [@media(width<=560px)]:pb-[4px]"
        ref={plansRef}
      >
        {PLANS.map((plan) => (
          <article
            key={plan.name}
            className={
              'plan w-[var(--pw)] mx-[-8px] [--pw:clamp(108px,16vw,290px)] [@media(560px<width<=820px)]:[--pw:clamp(96px,30vw,220px)] [@media(width<=560px)]:[--pw:min(320px,86vw)] [@media(width<=560px)]:m-0' +
              (plan.popular ? ' relative z-[2] mt-[-36px] [@media(width<=560px)]:mt-0' : '')
            }
            style={{ '--t': plan.t }}
          >
            <div
              className={
                'plan__card min-h-[calc(var(--pw)*1.05)] [box-shadow:var(--shadow-card)] [transform:rotate(var(--t))] [transition:transform_0.6s_var(--ease-out)] motion-reduce:[transition:none] rounded-[clamp(14px,1.2vw,22px)] flex flex-col p-[clamp(12px,1.3vw,24px)] [.plan:hover_&]:[transform:rotate(0)_translateY(-8px)] [@media(width<=560px)]:[transform:rotate(calc(var(--t)*0.4))] [@media(width<=560px)]:min-h-0' +
                (plan.popular ? ' bg-[var(--cobalt)] [color:var(--cream)]' : ' bg-transparent')
              }
            >
              <p className="flex items-center justify-between gap-[6px] font-medium [font-size:var(--fs-sm)]">
                {plan.name}
                {plan.popular && (
                  <>
                    {' '}
                    <span className="rounded-[999px] bg-transparent px-[9px] py-[4px] [color:var(--cobalt)] [font-size:var(--fs-micro)]">
                      Stores
                    </span>
                  </>
                )}
              </p>
              <p className="mt-[10px] font-semibold leading-none tracking-[-0.04em] [font-size:clamp(1.8rem,1rem_+_2.8vw,4rem)] [&_sup]:mr-[1px] [&_sup]:[font-size:max(0.8125rem,0.42em)] [&_sup]:[vertical-align:0.9em] [&_span]:ml-[2px] [&_span]:font-medium [&_span]:opacity-[0.7] [&_span]:[font-size:max(0.75rem,0.32em)] [&_span]:[letter-spacing:0]">
                <sup></sup>
                {plan.price}
                <span></span>
              </p>
              <p
                className={
                  'mt-auto pt-[18px] leading-[1.4] [font-size:var(--fs-xs)] [@media(width<=560px)]:pt-[14px]' +
                  (plan.popular ? ' [color:#fbfaf6d1]' : ' [color:var(--muted)]')
                }
              >
                {plan.note}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
