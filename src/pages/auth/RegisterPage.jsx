import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import { useAuthStore } from "../../store/authStore";
import { useApiMutation } from "../../api/adapter";
import {
  FiMail, FiLock, FiUser, FiPhone,
  FiCheck, FiArrowRight, FiArrowLeft, FiEye, FiEyeOff,
  FiAlertCircle, FiUserCheck, FiLogIn,
  FiShield, FiInfo,
} from "react-icons/fi";

const steps = [
  { field: "email", icon: FiMail, label: "What's your email?", short: "Email", hint: "We'll send order updates and receipts here.", placeholder: "you@example.com", type: "email" },
  { field: "password", icon: FiLock, label: "Create a password", short: "Password", hint: "Mix letters, numbers and a symbol for a stronger key.", placeholder: "••••••••", type: "password" },
  { field: "fullName", icon: FiUser, label: "What's your name?", short: "Name", hint: "This appears on your member card and deliveries.", placeholder: "Jane Doe", type: "text" },
  { field: "contact", icon: FiPhone, label: "Contact number", short: "Contact", hint: "Helps couriers reach you. You can skip this.", placeholder: "+1234567890", type: "text", optional: true },
];

const strengthLabels = ["Too short", "Weak", "Fair", "Good", "Strong"];
const strengthColors = ["#E5E7EB", "#FCA5A5", "#F87171", "#EF4444", "#DC2626"];

function passwordStrength(pw) {
  if (!pw) return 0;
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw) || pw.length >= 12) score++;
  return pw.length < 6 ? Math.min(score, 1) : score;
}

const slide = {
  enter: (dir) => ({ opacity: 0, x: dir * 48, filter: "blur(4px)" }),
  center: { opacity: 1, x: 0, filter: "blur(0px)" },
  exit: (dir) => ({ opacity: 0, x: dir * -48, filter: "blur(4px)" }),
};

const MESH = [
  { cls: "top-[-10%] left-[-10%] w-[34rem] h-[34rem] bg-red-100/50", a: { x: [0, 60, 0], y: [0, 40, 0], scale: [1, 1.1, 1] }, d: 16 },
  { cls: "bottom-[-15%] left-[20%] w-[30rem] h-[30rem] bg-white/80", a: { x: [0, -40, 0], y: [0, -30, 0], scale: [1, 1.15, 1] }, d: 18 },
  { cls: "top-[10%] right-[-12%] w-[28rem] h-[28rem] bg-red-200/30", a: { x: [0, -50, 0], y: [0, 50, 0], scale: [1.1, 1, 1.1] }, d: 20 },
  { cls: "bottom-[5%] right-[10%] w-[18rem] h-[18rem] bg-gray-200/80", a: { x: [0, 30, 0], y: [0, -40, 0] }, d: 12 },
];

const LABEL = "block text-sm font-semibold text-gray-700 mb-1.5";
const GHOST = "soft-btn soft-btn-ghost w-full shadow-none hover:shadow-none focus:shadow-none";

export default function RegisterPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [form, setForm] = useState({ email: "", password: "", fullName: "", contact: "" });
  const [showPw, setShowPw] = useState(false);

  const { mutate, isPending, error } = useApiMutation("/auth/register", "POST", {
    onSuccess: (data) => {
      login(data.token, data.user);
      navigate("/");
    },
  });

  const current = steps[step];
  const value = form[current.field];
  const isLast = step === steps.length - 1;
  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const canProceed = current.optional || (typeof value === "string" && value.trim().length > 0);

  const handleNext = () => {
    if (!canProceed) return;
    if (isLast) { mutate(form); return; }
    setDirection(1);
    setStep((s) => s + 1);
  };

  const handleBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 0));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && current.type !== "textarea") {
      e.preventDefault();
      handleNext();
    }
  };

  const strength = passwordStrength(form.password);
  const celebrate = isPending || (isLast && form.contact.trim().length > 0);
  const progress = celebrate ? 1 : (step + (value.trim() ? 0.5 : 0)) / steps.length;
  const InputIcon = current.icon;

  return (
    <MotionConfig reducedMotion="user">
      <div className="soft-page min-h-[100dvh] -mt-21 md:-mt-20 relative overflow-x-hidden">
        {/* Animated gradient mesh */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {MESH.map((m, i) => (
            <motion.div
              key={i}
              className={`absolute rounded-full blur-3xl ${m.cls}`}
              animate={m.a}
              transition={{ duration: m.d, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
          <div className="absolute inset-0 opacity-[0.35] [background-image:radial-gradient(#D1D5DB_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 py-8 sm:py-10 min-h-[100dvh] grid grid-cols-1 lg:grid-cols-1 gap-x-12 gap-y-6 items-center">

          {/* Right column: multi-step form */}
          <div className="w-[90%] mx-auto flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 90, damping: 16 }}
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900 tracking-tight">Create an account</h2>
                  <p className="mt-1 text-sm text-gray-500">Join DiObral for a seamless shopping experience</p>
                </div>
                <span className="soft-icon-tile flex-shrink-0 shadow-none hover:shadow-none focus:shadow-none"><FiUserCheck className="h-5 w-5" /></span>
              </div>

              {/* Step progress bar */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs text-red-600 font-semibold uppercase tracking-wide">
                    Step {step + 1} of {steps.length}
                  </p>
                  <p className="text-xs text-gray-400">{current.short}</p>
                </div>
                <div className="relative h-2 rounded-full bg-gray-200 overflow-hidden">
                  <motion.div
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-red-400 to-red-600"
                    initial={false}
                    animate={{ width: `${Math.max(progress, 0.04) * 100}%` }}
                    transition={{ type: "spring", stiffness: 80, damping: 18 }}
                  />
                  <motion.div
                    className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                    animate={{ x: ["-4rem", "34rem"] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.6 }}
                  />
                </div>
                <div className="grid grid-cols-4 gap-2 mt-3">
                  {steps.map((s, i) => {
                    const done = i < step;
                    const active = i === step;
                    return (
                      <div key={s.field} className="flex flex-col items-center gap-1.5">
                        <motion.div
                          animate={{
                            backgroundColor: done ? "#DC2626" : active ? "#FEF2F2" : "#FFFFFF",
                            scale: active ? 1.08 : 1,
                          }}
                          transition={{ type: "spring", stiffness: 220, damping: 16 }}
                          className={`w-10 h-10 rounded-2xl flex items-center justify-center ring-1 ${active ? "ring-red-300" : done ? "ring-red-600" : "ring-gray-200"}`}
                        >
                          <AnimatePresence mode="wait" initial={false}>
                            {done ? (
                              <motion.span key="done" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }}>
                                <FiCheck size={16} className="text-white" />
                              </motion.span>
                            ) : (
                              <motion.span key="icon" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                                <s.icon size={16} className={active ? "text-red-600" : "text-gray-400"} />
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </motion.div>
                        <span className={`text-[11px] ${active ? "text-red-600 font-semibold" : "text-gray-400"}`}>{s.short}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                {error && (
                  <motion.div
                    role="alert"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-2xl mb-5 ring-1 ring-red-100 flex items-center gap-2"
                  >
                    <FiAlertCircle className="h-4 w-4 flex-shrink-0" />
                    {error.response?.data?.message || "Registration failed"}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Sliding Fields Area */}
              <div className="min-h-[190px] relative">
                <AnimatePresence mode="wait" custom={direction} initial={false}>
                  <motion.div
                    key={step}
                    custom={direction}
                    variants={slide}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ type: "spring", stiffness: 260, damping: 26 }}
                  >
                    <h3 className="text-xl font-semibold text-gray-900 tracking-tight mb-1">{current.label}</h3>
                    <p className="text-sm text-gray-500 mb-4 flex items-center gap-1.5">
                      <FiInfo className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" />
                      {current.optional ? "Optional, you can skip this field safely" : current.hint}
                    </p>

                    <label htmlFor={`reg-${current.field}`} className={LABEL}>{current.short}</label>
                    <div className="relative group">
                      <span aria-hidden="true" className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400 group-focus-within:bg-red-50 group-focus-within:text-red-600 transition-colors">
                        <InputIcon className="h-4 w-4" />
                      </span>
                      {current.type === "password" ? (
                        <>
                          <input
                            id={`reg-${current.field}`}
                            name={current.field}
                            type={showPw ? "text" : "password"}
                            placeholder={current.placeholder}
                            autoComplete={{ email: "email", password: "new-password", fullName: "name", contact: "tel" }[current.field]}
                            value={value}
                            onChange={handleChange}
                            onKeyDown={handleKeyDown}
                            autoFocus
                            className="soft-input w-full h-11 pl-11 pr-10 bg-white border border-gray-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 shadow-none hover:shadow-none focus:shadow-none"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPw(!showPw)}
                            aria-label={showPw ? "Hide password" : "Show password"}
                            aria-pressed={showPw}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-600 transition-colors"
                          >
                            {showPw ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                          </button>
                        </>
                      ) : (
                        <input
                          id={`reg-${current.field}`}
                          name={current.field}
                          type={current.type || "text"}
                          inputMode={current.field === "contact" ? "tel" : undefined}
                          placeholder={current.placeholder}
                          autoComplete={{ email: "email", password: "new-password", fullName: "name", contact: "tel" }[current.field]}
                          value={value}
                          onChange={handleChange}
                          onKeyDown={handleKeyDown}
                          autoFocus
                          className="soft-input w-full h-11 pl-11 pr-4 bg-white border border-gray-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 shadow-none hover:shadow-none focus:shadow-none"
                        />
                      )}
                    </div>

                    {current.type === "password" && (
                      <div className="mt-3">
                        <div className="grid grid-cols-4 gap-1.5">
                          {[1, 2, 3, 4].map((n) => (
                            <div key={n} className="h-1.5 rounded-full bg-gray-200 overflow-hidden">
                              <motion.div
                                className="h-full rounded-full"
                                initial={false}
                                animate={{
                                  width: strength >= n ? "100%" : "0%",
                                  backgroundColor: strengthColors[strength],
                                }}
                                transition={{ duration: 0.35, delay: (n - 1) * 0.05 }}
                              />
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center justify-between mt-1.5 text-xs">
                          <span className="flex items-center gap-1 text-gray-500">
                            <FiShield className="h-3 w-3" />Password strength
                          </span>
                          <motion.span
                            key={strength}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={strength >= 3 ? "text-red-600 font-semibold" : "text-gray-500"}
                          >
                            {form.password ? strengthLabels[strength] : ""}
                          </motion.span>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation */}
              <div className="flex items-center gap-3 mt-5">
                <AnimatePresence initial={false}>
                  {step > 0 && (
                    <motion.button
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      exit={{ opacity: 0, width: 0 }}
                      whileTap={{ scale: 0.97 }}
                      type="button"
                      onClick={handleBack}
                      className="soft-btn soft-btn-ghost overflow-hidden whitespace-nowrap shadow-none hover:shadow-none focus:shadow-none"
                    >
                      <FiArrowLeft size={15} />
                      <span>Back</span>
                    </motion.button>
                  )}
                </AnimatePresence>

                <motion.button
                  type="button"
                  whileHover={canProceed ? { scale: 1.01 } : {}}
                  whileTap={canProceed ? { scale: 0.98 } : {}}
                  onClick={handleNext}
                  disabled={(!canProceed && !current.optional) || isPending}
                  className="soft-btn soft-btn-primary h-11 text-sm flex-1 shadow-none hover:shadow-none focus:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isPending ? (
                    <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                  ) : isLast ? (
                    <><FiUserCheck size={16} />Create Account</>
                  ) : (
                    <><span className="pl-1">Next step</span><FiArrowRight size={15} /></>
                  )}
                </motion.button>
              </div>

              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
                <div className="relative flex justify-center"><span className="px-3 text-sm text-gray-500 bg-white">Already have an account?</span></div>
              </div>

              <Link to="/signin" className={GHOST}><FiLogIn size={12} />Sign in</Link>
            </motion.div>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
