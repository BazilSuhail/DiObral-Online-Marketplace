import { motion, MotionConfig } from "motion/react"
import { Link } from "react-router-dom"
import {
  FiShoppingBag,
  FiTruck,
  FiSettings,
  FiHeart,
  FiShield,
  FiAward,
  FiTarget,
  FiZap,
  FiGlobe,
  FiTrendingUp,
  FiArrowRight,
  FiSmile,
  FiPackage,
  FiCalendar,
  FiStar,
  FiTag,
  FiGift,
  FiUsers,
} from "react-icons/fi"

const EASE = [0.16, 1, 0.3, 1]

// Fades and lifts a block the first time it scrolls into view.
const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay, ease: EASE }}
    className={className}
  >
    {children}
  </motion.div>
)

const Eyebrow = ({ icon: Icon, children, light = false }) => (
  <span
    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wide ${
      light ? "border-white/40 text-white" : "border-red-200 text-red-600"
    }`}
  >
    {Icon && <Icon className="h-3.5 w-3.5" />}
    {children}
  </span>
)

const SectionHead = ({ icon, eyebrow, title, accent, body, light = false }) => (
  <Reveal className="mx-auto mb-14 max-w-3xl text-center">
    <Eyebrow icon={icon} light={light}>
      {eyebrow}
    </Eyebrow>
    <h2
      className={`mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl ${
        light ? "text-white" : "text-gray-900"
      }`}
    >
      {title} <span className={light ? "text-red-100" : "text-red-600"}>{accent}</span>
    </h2>
    {body && <p className={`mt-5 text-lg leading-relaxed ${light ? "text-red-50" : "text-gray-600"}`}>{body}</p>}
  </Reveal>
)

const ButtonLink = ({ to, variant = "primary", children }) => {
  const styles =
    variant === "primary"
      ? "bg-red-600 text-white shadow-lg shadow-red-300/50 hover:bg-red-700"
      : "border border-red-200 text-red-600 hover:bg-red-50"
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold transition-colors ${styles}`}
    >
      {children}
    </Link>
  )
}

const HeroChip = ({ icon: Icon, label, className, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
    transition={{
      opacity: { duration: 0.5, delay },
      scale: { duration: 0.5, delay },
      y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay },
    }}
    className={`absolute flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-gray-800 shadow-lg backdrop-blur-md ${className}`}
  >
    <Icon className="h-4 w-4 text-red-600" />
    {label}
  </motion.div>
)

const StatCard = ({ icon: Icon, number, label }) => (
  <div className="group rounded-3xl border border-red-100 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-red-300 hover:shadow-xl">
    <span className="mx-auto mb-4 flex h-11 w-11 items-center justify-center text-red-600 transition-transform duration-300 group-hover:scale-110">
      <Icon className="h-6 w-6" />
    </span>
    <div className="text-4xl font-semibold text-red-600">{number}</div>
    <div className="mt-1 text-sm font-medium text-gray-600">{label}</div>
  </div>
)

const ServiceCard = ({ icon: Icon, title, description }) => (
  <div className="group rounded-3xl border border-red-100 p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-red-300 hover:shadow-xl">
    <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-200 text-red-600 transition-colors duration-300 group-hover:bg-red-600 group-hover:text-white">
      <Icon className="h-6 w-6" />
    </span>
    <h3 className="mb-2 text-lg font-semibold text-gray-900">{title}</h3>
    <p className="text-sm leading-relaxed text-gray-600">{description}</p>
  </div>
)

const ValueCard = ({ icon: Icon, title, description }) => (
  <div className="rounded-3xl border border-red-200 p-7 transition-colors duration-300 hover:border-red-400">
    <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-red-200 text-red-600">
      <Icon className="h-6 w-6" />
    </span>
    <h3 className="mb-2 text-lg font-semibold text-gray-900">{title}</h3>
    <p className="text-sm leading-relaxed text-gray-600">{description}</p>
  </div>
)

const services = [
  {
    icon: FiSettings,
    title: "Manufacturing",
    description: "State-of-the-art manufacturing processes delivering products that exceed expectations in quality and design.",
  },
  {
    icon: FiShoppingBag,
    title: "Sales",
    description: "Premium retail experience prioritizing customer needs and delivering exceptional service worldwide.",
  },
  {
    icon: FiGlobe,
    title: "Export",
    description: "Global export services maintaining honesty and transparency in all international dealings.",
  },
  {
    icon: FiZap,
    title: "Customization",
    description: "Utilizing cutting-edge technology to ensure high production standards and personalized solutions.",
  },
  {
    icon: FiTrendingUp,
    title: "Design",
    description: "Crafting unique designs that reflect style, quality and contemporary fashion trends.",
  },
  {
    icon: FiUsers,
    title: "Customer Support",
    description: "24/7 exceptional support ensuring complete customer satisfaction and a seamless experience.",
  },
]

const values = [
  { icon: FiAward, title: "Excellence", description: "The highest standards in everything we do, from design to customer service." },
  { icon: FiHeart, title: "Passion", description: "Genuine love for fashion and a commitment to creating beautiful products." },
  { icon: FiShield, title: "Integrity", description: "Honesty, transparency and ethical practice in every business dealing." },
  { icon: FiTarget, title: "Innovation", description: "Evolving with new technology to stay ahead of trends." },
]

const stats = [
  { icon: FiSmile, number: "50K+", label: "Happy customers" },
  { icon: FiPackage, number: "200K+", label: "Products sold" },
  { icon: FiGlobe, number: "25+", label: "Countries served" },
  { icon: FiCalendar, number: "8+", label: "Years of experience" },
]

const milestones = [
  { icon: FiTarget, title: "Built on quality", text: "We started with one idea: premium fashion that holds up, season after season." },
  { icon: FiHeart, title: "Built on trust", text: "Customer satisfaction shapes every product, every delivery and every return." },
  { icon: FiGlobe, title: "Built for the world", text: "From manufacturing to global export, we serve shoppers in more than 25 countries." },
]

const perks = [
  { icon: FiTruck, label: "Free delivery" },
  { icon: FiShield, label: "Secure checkout" },
  { icon: FiZap, label: "AI assistant" },
  { icon: FiGift, label: "Curated bundles" },
  { icon: FiTag, label: "Everyday deals" },
]

export default function AboutPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen overflow-hidden text-gray-900">
        {/* Hero */}
        <section className="relative">

          <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
            <Reveal>
              <Eyebrow icon={FiStar}>About DiObral</Eyebrow>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                Premium fashion, <span className="text-red-600">made to last.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
                We are a leading name in premium fashion. Our dedication to quality and innovation sets us apart in clothing
                sales, manufacturing and global export.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <ButtonLink to="/productlist/all">
                  Shop now <FiArrowRight />
                </ButtonLink>
                <ButtonLink to="/signup" variant="outline">
                  Create account
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={0.15} className="relative mx-auto w-full max-w-xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] shadow-2xl ring-1 ring-red-100">
                <img src="/home/home2.webp" alt="DiObral fashion" className="h-full w-full object-cover" loading="eager" />
              </div>
              <div className="absolute -bottom-6 -left-6 hidden h-40 w-40 overflow-hidden rounded-3xl border-4 border-red-50 shadow-xl sm:block">
                <img src="/home/home3.webp" alt="" className="h-full w-full object-cover" loading="lazy" />
              </div>
              <HeroChip icon={FiTruck} label="Free delivery" className="-left-4 top-8 -rotate-3" delay={0.4} />
              <HeroChip icon={FiShield} label="Secure checkout" className="-right-2 top-1/2 rotate-2" delay={0.6} />
              <HeroChip icon={FiZap} label="AI assistant" className="right-6 bottom-6" delay={0.8} />
            </Reveal>
          </div>
        </section>

        {/* Stats */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <StatCard {...s} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* Story */}
        <section className="mx-auto grid max-w-7xl gap-14 px-4 pb-20 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal>
            <Eyebrow icon={FiHeart}>Our story</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Founded on quality and <span className="text-red-600">customer satisfaction.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-gray-600">
              Through expert craftsmanship and timeless style, we deliver products that exceed expectations, season after
              season.
            </p>
          </Reveal>
          <div className="relative space-y-8 border-l-2 border-red-200 pl-8">
            {milestones.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.1}>
                <div className="relative flex gap-4">
                  <span className="absolute -left-[46px] flex h-8 w-8 items-center justify-center rounded-full border border-red-200 text-red-600">
                    <m.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{m.title}</h3>
                    <p className="mt-1 leading-relaxed text-gray-600">{m.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Services */}
        <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHead
              icon={FiSettings}
              eyebrow="What we do"
              title="What we"
              accent="offer"
              body="From manufacturing to global export, we provide comprehensive solutions that exceed expectations."
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <Reveal key={s.title} delay={(i % 3) * 0.08}>
                  <ServiceCard {...s} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Free delivery */}
        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-5xl rounded-[32px] border border-red-200 px-8 py-14 text-center sm:px-14">
            <div className="mx-auto mb-6 flex items-center justify-center gap-4 text-red-600">
              <FiTruck className="h-8 w-8" />
              <FiPackage className="h-8 w-8" />
              <FiShield className="h-8 w-8" />
            </div>
            <h2 className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">Free delivery</h2>
            <p className="mt-3 text-lg text-gray-600">
              On <span className="font-semibold text-red-600">$100</span> or above
            </p>
          </Reveal>
        </section>

        {/* Values */}
        <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHead
              icon={FiAward}
              eyebrow="What we believe"
              title="Our"
              accent="values"
              body="The core values behind every decision, from the product we design to the way we serve you."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((v, i) => (
                <Reveal key={v.title} delay={i * 0.08}>
                  <ValueCard {...v} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Perks */}
        <section className="px-4 pb-20 sm:px-6 lg:px-8">
          <Reveal className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-6 py-6">
            {perks.map((p) => (
              <div key={p.label} className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <p.icon className="h-5 w-5 text-red-600" />
                {p.label}
              </div>
            ))}
          </Reveal>
        </section>

        {/* CTA */}
        <section className="px-4 pb-24 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-4xl rounded-[32px] border border-red-200 px-8 py-14 text-center sm:px-14">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-200 text-red-600">
              <FiShoppingBag className="h-6 w-6" />
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
              Ready to experience <span className="text-red-600">DiObral?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-gray-600">
              Discover the latest collections and see the difference that quality, style and great service can make.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <ButtonLink to="/productlist/all">
                Shop now <FiArrowRight />
              </ButtonLink>
              <ButtonLink to="/stores" variant="outline">
                <FiGift /> Browse stores
              </ButtonLink>
            </div>
          </Reveal>
        </section>
      </main>
    </MotionConfig>
  )
}
