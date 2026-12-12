"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Gift, Check, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/seo";
import { GOALS, trackGoal } from "@/lib/analytics";
import { getPhoneError, sendLead } from "@/lib/sendLead";

type Status = "idle" | "sending" | "success" | "error";

const phoneDisplay = SITE_CONFIG.phone.replace(/-/g, " ");

const steps = [
  {
    id: 1,
    question: "Какая форма кухни вам нужна?",
    options: [
      { id: "l-shape", label: "Угловая (Г-образная)", icon: "⌐" },
      { id: "straight", label: "Прямая", icon: "—" },
      { id: "u-shape", label: "П-образная", icon: "⊓" },
      { id: "island", label: "С островом", icon: "▫" },
      { id: "unsure", label: "Нужна помощь с выбором", icon: "?" },
    ],
  },
  {
    id: 2,
    question: "Какая примерная длина кухни?",
    options: [
      { id: "small", label: "До 2,5 м", icon: "📏" },
      { id: "medium", label: "2,5–4 м", icon: "📐" },
      { id: "large", label: "4–6 м", icon: "📊" },
      { id: "xlarge", label: "Более 6 м", icon: "📈" },
      { id: "measure", label: "Размеры пока неизвестны", icon: "?" },
    ],
  },
  {
    id: 3,
    question: "Какой бюджет планируете?",
    options: [
      { id: "economy", label: "До 150 000 ₽", icon: "💰" },
      { id: "standard", label: "150 000–300 000 ₽", icon: "💎" },
      { id: "premium", label: "300 000–500 000 ₽", icon: "👑" },
      { id: "luxury", label: "Более 500 000 ₽", icon: "🏆" },
      { id: "undecided", label: "Пока сравниваю варианты", icon: "≈" },
    ],
  },
];

const Quiz = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [phoneError, setPhoneError] = useState<string>();

  const handleSelect = (stepId: number, optionId: string) => {
    if (!Object.keys(answers).length) trackGoal(GOALS.quizStart);
    setAnswers({ ...answers, [stepId]: optionId });
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const error = getPhoneError(phone);
    setPhoneError(error);
    if (error) return;
    setStatus("sending");

    const answerLabels: Record<string, string> = {};
    for (const step of steps) {
      const selectedId = answers[step.id];
      if (selectedId) {
        const option = step.options.find((o) => o.id === selectedId);
        answerLabels[step.question] = option?.label ?? selectedId;
      }
    }

    try {
      await sendLead({
        phone,
        source: "Квиз — заявка на предварительный расчёт",
        details: answerLabels,
      });

      trackGoal(GOALS.quizLead);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="quiz" className="py-10 md:py-20 scroll-mt-16">
      <div className="container-custom">
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-4 md:mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground mb-4">
              <Gift className="w-4 h-4" />
              <span className="text-sm font-medium">Заявка на расчёт кухни</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ответьте на 3 вопроса
            </h2>
            <p className="text-muted-foreground">
              Выберите планировку, длину и бюджет. На последнем шаге оставьте телефон для расчёта.
            </p>
          </div>

          {/* Progress */}
          <div role="group" className="flex items-center justify-center gap-2 mb-4 md:mb-8" aria-label={`Шаг ${currentStep + 1} из 4`}>
            {[...steps, { id: 4 }].map((step, index) => (
              <div
                key={step.id}
                className={`quiz-step ${
                  index < currentStep
                    ? "completed"
                    : index === currentStep
                    ? "active"
                    : "pending"
                }`}
              />
            ))}
          </div>

          {/* Quiz Card */}
          <div className="premium-card p-4 md:p-10">
            <AnimatePresence mode="wait" initial={false}>
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Заявка отправлена</h3>
                  <p role="status" className="text-muted-foreground mb-4">
                    Менеджер свяжется с вами, чтобы уточнить размеры и комплектацию. Расчёт будет подготовлен после обсуждения.
                  </p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground">
                    <Gift className="w-4 h-4" />
                    <span className="text-sm font-medium">Мы скоро свяжемся с вами!</span>
                  </div>
                </motion.div>
              ) : status === "error" ? (
                <motion.div
                  key="error"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-8 h-8 text-destructive" />
                  </div>
                  <h3 role="alert" className="text-2xl font-bold mb-2">Не удалось отправить</h3>
                  <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                    Что-то пошло не так. Позвоните нам напрямую — рассчитаем стоимость по телефону.
                  </p>
                  <a
                    href={`tel:${SITE_CONFIG.phoneClean}`}
                    className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-primary text-primary-foreground font-semibold"
                  >
                    <Phone className="w-5 h-5" />
                    Позвонить {phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="block mx-auto mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Попробовать ещё раз
                  </button>
                </motion.div>
              ) : currentStep < steps.length ? (
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 aria-live="polite" className="text-xl md:text-2xl font-semibold mb-4 text-center">
                      {steps[currentStep].question}
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-2 sm:gap-4">
                      {steps[currentStep].options.map((option) => (
                        <button
                          type="button"
                          aria-pressed={answers[steps[currentStep].id] === option.id}
                          key={option.id}
                          onClick={() => handleSelect(steps[currentStep].id, option.id)}
                          className={`flex items-center justify-center gap-2 min-h-12 px-2 py-2 sm:p-4 rounded-xl border-2 transition-colors duration-200 hover:border-primary hover:bg-accent sm:last:col-span-2 ${
                            answers[steps[currentStep].id] === option.id
                              ? "border-primary bg-accent"
                              : "border-border"
                          }`}
                        >
                          <span aria-hidden="true" className="hidden sm:block text-xl">{option.icon}</span>
                          <span className="font-medium">{option.label}</span>
                        </button>
                      ))}
                    </div>

                    {currentStep > 0 && (
                      <button
                        type="button"
                        onClick={() => setCurrentStep(currentStep - 1)}
                        className="flex items-center gap-2 mt-6 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        Назад
                      </button>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="phone"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                      <Gift className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-semibold mb-2">
                      Куда перезвонить для расчёта?
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Проверьте пожелания и оставьте телефон. Менеджер подготовит расчёт после уточнения комплектации.
                    </p>
                    <dl className="mb-6 space-y-2 text-left text-sm">
                      {steps.map((step) => <div key={step.id}><dt className="text-muted-foreground">{step.question}</dt><dd className="font-medium">{step.options.find((option) => option.id === answers[step.id])?.label ?? "Не выбрано"}</dd></div>)}
                    </dl>
                    <form method="post" onSubmit={handleSubmit} className="max-w-sm mx-auto space-y-4" aria-busy={status === "sending"}>
                      <label htmlFor="quiz-phone" className="block text-left text-sm font-medium">Телефон</label>
                      <input
                        id="quiz-phone"
                        name="phone"
                        autoComplete="tel"
                        inputMode="tel"
                        maxLength={30}
                        aria-invalid={Boolean(phoneError)}
                        aria-describedby={phoneError ? "quiz-phone-error" : undefined}
                        type="tel"
                        placeholder="+7 (___) ___-__-__"
                        value={phone}
                        onChange={(e) => { setPhone(e.target.value); setPhoneError(undefined); }}
                        onInvalid={() => setPhoneError("Укажите телефон для связи.")}
                        required
                        className="premium-input text-center"
                      />
                      {phoneError && <p id="quiz-phone-error" role="alert" className="text-left text-sm text-destructive">{phoneError}</p>}
                      <Button
                        type="submit"
                        size="lg"
                        className="w-full group"
                        disabled={status === "sending"}
                      >
                        {status === "sending" ? (
                          "Отправляем…"
                        ) : (
                          <>
                            Получить предварительный расчёт
                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </Button>
                      <p role="status" className="sr-only">{status === "sending" ? "Заявка отправляется, дождитесь подтверждения." : ""}</p>
                      <p className="text-xs text-muted-foreground">
                        Нажимая кнопку, вы соглашаетесь с{" "}
                        <a
                          href="/privacy"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline"
                        >
                          политикой конфиденциальности
                        </a>
                      </p>
                    </form>

                    <button
                      type="button"
                      disabled={status === "sending"}
                      onClick={() => setCurrentStep(currentStep - 1)}
                      className="flex items-center gap-2 mt-6 mx-auto text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Назад
                    </button>
                  </motion.div>
                )
              }
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Quiz;
