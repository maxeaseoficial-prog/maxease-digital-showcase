import {
  createContext,
  useContext,
  useEffect,
  useState,
  useMemo,
  useRef,
  useCallback,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowLeft } from "lucide-react";
import { trackGPTAdsEvent } from "@/lib/gpt-ads-tracking";

/* ---------------- Types ---------------- */
type ServiceKey = "audiovisual" | "sites" | "sistemas" | "criativos";

type FormData = Record<string, string>;

type QuoteContextType = {
  open: () => void;
  close: () => void;
  isOpen: boolean;
};

const QuoteContext = createContext<QuoteContextType | null>(null);

export function useQuoteModal() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuoteModal must be used within QuoteModalProvider");
  return ctx;
}

/* ---------------- Config ---------------- */
const WHATSAPP_NUMBER = "5542988377640";

const services: {
  key: ServiceKey;
  title: string;
  desc: string;
}[] = [
  {
    key: "audiovisual",
    title: "Produção Audiovisual",
    desc: "Vídeos institucionais, comerciais e reels.",
  },
  {
    key: "sites",
    title: "Sites Profissionais",
    desc: "Landing pages, institucionais e catálogos.",
  },
  {
    key: "sistemas",
    title: "Sistemas Personalizados",
    desc: "Sistemas sob medida para o seu negócio.",
  },
  {
    key: "criativos",
    title: "Criativos para Campanhas",
    desc: "Vídeos e criativos para tráfego pago.",
  },
];

type FieldType = "text" | "textarea" | "select" | "radio";
type FieldDef = {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  options?: string[];
  required?: boolean;
};

type SectionDef = { title: string; fields: FieldDef[] };

const commonInfo = (extra: FieldDef[] = []): FieldDef[] => [
  { name: "nome", label: "Nome", type: "text", required: true, placeholder: "Seu nome completo" },
  {
    name: "empresa",
    label: "Empresa",
    type: "text",
    required: true,
    placeholder: "Nome da sua empresa",
  },
  {
    name: "instagram",
    label: "Instagram (@)",
    type: "text",
    required: true,
    placeholder: "@suaempresa",
  },
  ...extra,
];

const schemas: Record<ServiceKey, SectionDef[]> = {
  audiovisual: [
    {
      title: "Informações",
      fields: commonInfo([
        {
          name: "cidade",
          label: "Cidade",
          type: "text",
          required: true,
          placeholder: "Sua cidade",
        },
      ]),
    },
    {
      title: "Projeto",
      fields: [
        {
          name: "tipo",
          label: "Tipo de vídeo",
          type: "radio",
          required: true,
          options: ["Institucional", "Comercial", "Reels", "Evento", "Outro"],
        },
        {
          name: "quantidade",
          label: "Quantidade de vídeos",
          type: "text",
          required: true,
          placeholder: "Ex.: 4",
        },
        {
          name: "tempo",
          label: "Tempo médio dos vídeos",
          type: "text",
          required: true,
          placeholder: "Ex.: 4 vídeos de até 30s e 2 vídeos de aproximadamente 1 minuto.",
        },
        {
          name: "prazo",
          label: "Prazo desejado",
          type: "text",
          required: true,
          placeholder: "Ex.: 30 dias",
        },
        {
          name: "descricao",
          label: "Conte um pouco sobre o projeto",
          type: "textarea",
          required: true,
          placeholder:
            "Descreva seu projeto, objetivo, referências ou qualquer informação importante.",
        },
      ],
    },
  ],
  sites: [
    { title: "Informações", fields: commonInfo() },
    {
      title: "Projeto",
      fields: [
        {
          name: "tipo",
          label: "Tipo de site",
          type: "radio",
          required: true,
          options: ["Landing Page", "Institucional", "Catálogo", "Outro"],
        },
        {
          name: "dominio",
          label: "Já possui domínio?",
          type: "radio",
          required: true,
          options: ["Sim", "Não"],
        },
        {
          name: "identidade",
          label: "Já possui identidade visual?",
          type: "radio",
          required: true,
          options: ["Sim", "Não"],
        },
        {
          name: "prazo",
          label: "Prazo desejado",
          type: "text",
          required: true,
          placeholder: "Ex.: 30 dias",
        },
        {
          name: "descricao",
          label: "Descreva seu projeto",
          type: "textarea",
          required: true,
          placeholder: "Descreva o projeto, objetivo e referências.",
        },
      ],
    },
  ],
  sistemas: [
    { title: "Informações", fields: commonInfo() },
    {
      title: "Projeto",
      fields: [
        {
          name: "sistema",
          label: "Qual sistema você precisa?",
          type: "text",
          required: true,
          placeholder: "Ex.: Sistema de gestão de clientes",
        },
        {
          name: "usuarios",
          label: "Quantas pessoas utilizarão o sistema?",
          type: "text",
          required: true,
          placeholder: "Ex.: 5 usuários",
        },
        {
          name: "prazo",
          label: "Prazo desejado",
          type: "text",
          required: true,
          placeholder: "Ex.: 60 dias",
        },
        {
          name: "descricao",
          label: "Explique como gostaria que o sistema funcionasse",
          type: "textarea",
          required: true,
          placeholder: "Descreva o funcionamento desejado.",
        },
      ],
    },
  ],
  criativos: [
    { title: "Informações", fields: commonInfo() },
    {
      title: "Projeto",
      fields: [
        {
          name: "quantidade",
          label: "Quantidade de criativos",
          type: "text",
          required: true,
          placeholder: "Ex.: 10 criativos",
        },
        {
          name: "formato",
          label: "Formato",
          type: "radio",
          required: true,
          options: ["Vertical", "Horizontal", "Ambos"],
        },
        {
          name: "prazo",
          label: "Prazo desejado",
          type: "text",
          required: true,
          placeholder: "Ex.: 15 dias",
        },
        {
          name: "descricao",
          label: "Descreva sua campanha ou objetivo",
          type: "textarea",
          required: true,
          placeholder: "Descreva a campanha, público-alvo e objetivo.",
        },
      ],
    },
  ],
};

const serviceLabels: Record<ServiceKey, string> = {
  audiovisual: "Produção Audiovisual",
  sites: "Sites Profissionais",
  sistemas: "Sistemas Personalizados",
  criativos: "Criativos para Campanhas",
};

/* ---------------- Input hardening ---------------- */
// Cap free-form user text and strip control chars before it ever leaves the browser.
// Keeps accents/emoji intact but removes NUL/ANSI escapes and other non-printable
// bytes that could be used to smuggle payloads into the outbound WhatsApp URL.
const MAX_FIELD_LENGTH = 500;
const MAX_TEXTAREA_LENGTH = 2000;

function sanitizeInput(raw: string, max: number): string {
  if (!raw) return "";
  // eslint-disable-next-line no-control-regex
  return raw.replace(/[\u0000-\u0008\u000B-\u001F\u007F-\u009F]/g, "").slice(0, max);
}

/* ---------------- WhatsApp message builders ---------------- */
const emoji = (codePoint: number) => String.fromCodePoint(codePoint);

const E = {
  pin: emoji(0x1f4cc),
  person: emoji(0x1f464),
  building: emoji(0x1f3e2),
  camera: emoji(0x1f4f7),
  location: emoji(0x1f4cd),
  videoCamera: emoji(0x1f3a5),
  clapper: emoji(0x1f3ac),
  stopwatch: `${emoji(0x23f1)}\uFE0F`,
  calendar: emoji(0x1f4c5),
  memo: emoji(0x1f4dd),
  globe: emoji(0x1f310),
  link: emoji(0x1f517),
  palette: emoji(0x1f3a8),
  computer: emoji(0x1f4bb),
  users: emoji(0x1f465),
  ruler: emoji(0x1f4d0),
};

function fieldLine(icon: string, label: string, value?: string) {
  const clean = value ? sanitizeInput(value, MAX_TEXTAREA_LENGTH).trim() : "";
  return `${icon} ${label}:\n\n${clean || "Não informado"}`;
}

function buildMessage(service: ServiceKey, data: FormData): string {
  const lines = [
    "Olá Henrique!",
    "Gostaria de solicitar um orçamento.",
    fieldLine(E.pin, "Serviço", serviceLabels[service]),
    fieldLine(E.person, "Nome", data.nome),
    fieldLine(E.building, "Empresa", data.empresa),
    fieldLine(E.camera, "Instagram", data.instagram),
  ];

  if (service === "audiovisual") {
    lines.push(
      fieldLine(E.location, "Cidade", data.cidade),
      fieldLine(E.videoCamera, "Tipo de vídeo", data.tipo),
      fieldLine(E.clapper, "Quantidade", data.quantidade),
      fieldLine(E.stopwatch, "Tempo médio", data.tempo),
      fieldLine(E.calendar, "Prazo", data.prazo),
      fieldLine(E.memo, "Descrição", data.descricao),
    );
  } else if (service === "sites") {
    lines.push(
      fieldLine(E.globe, "Tipo de site", data.tipo),
      fieldLine(E.link, "Já possui domínio?", data.dominio),
      fieldLine(E.palette, "Já possui identidade visual?", data.identidade),
      fieldLine(E.calendar, "Prazo", data.prazo),
      fieldLine(E.memo, "Descrição", data.descricao),
    );
  } else if (service === "sistemas") {
    lines.push(
      fieldLine(E.computer, "Sistema desejado", data.sistema),
      fieldLine(E.users, "Usuários", data.usuarios),
      fieldLine(E.calendar, "Prazo", data.prazo),
      fieldLine(E.memo, "Descrição", data.descricao),
    );
  } else if (service === "criativos") {
    lines.push(
      fieldLine(E.clapper, "Quantidade", data.quantidade),
      fieldLine(E.ruler, "Formato", data.formato),
      fieldLine(E.calendar, "Prazo", data.prazo),
      fieldLine(E.memo, "Descrição", data.descricao),
    );
  }

  return `${lines.join("\n\n")}\n\nAguardo seu retorno!`;
}

/* ---------------- Provider ---------------- */
export function QuoteModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ open, close, isOpen }), [open, close, isOpen]);

  return (
    <QuoteContext.Provider value={value}>
      {children}
      <QuoteModal isOpen={isOpen} onClose={close} />
    </QuoteContext.Provider>
  );
}

/* ---------------- Modal ---------------- */
function QuoteModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [service, setService] = useState<ServiceKey | null>(null);
  const [data, setData] = useState<FormData>({});
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const totalSteps = 3;

  const reset = () => {
    setStep(0);
    setService(null);
    setData({});
    setErrors({});
  };

  const handleClose = () => {
    onClose();
    setTimeout(reset, 300);
  };

  const currentFields = useMemo<FieldDef[]>(() => {
    if (!service) return [];
    return schemas[service].flatMap((s) => s.fields);
  }, [service]);

  const validateStep2 = () => {
    const newErrors: Record<string, boolean> = {};
    currentFields.forEach((f) => {
      if (f.required && !data[f.name]?.trim()) newErrors[f.name] = true;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const canContinueStep1 = !!service;
  const canContinueStep2 = currentFields.every((f) => !f.required || data[f.name]?.trim());

  const handleNext = () => {
    if (step === 0 && !canContinueStep1) return;
    if (step === 1 && !validateStep2()) return;
    setStep((s) => s + 1);
  };

  const handleBack = () => setStep((s) => Math.max(0, s - 1));

  const handleSend = () => {
    if (!service) return;
    const msg = buildMessage(service, data);
    const url = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");

    // Track lead form submission event
    trackGPTAdsEvent("lead_form_submitted", {
      service: service,
      source: "budget_modal",
    });

    handleClose();
  };

  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    body.current?.scrollTo(0, 0);
  }, [step]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => e.key === "Escape" && handleClose();
    addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = prev;
      removeEventListener("keydown", key);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="mq"
        >
          <div onClick={handleClose} className="mq__back" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Solicitar orçamento"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mq__box"
          >
            <div className="mq__top">
              <span>
                Etapa {step + 1} de {totalSteps}
              </span>
              <div className="mq__steps" aria-hidden="true">
                {Array.from({ length: totalSteps }, (_, i) => (
                  <i key={i} className={i <= step ? "is-on" : ""} />
                ))}
              </div>
              <button type="button" onClick={handleClose} aria-label="Fechar">
                <X />
              </button>
            </div>

            <div ref={body} className="mq__body">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                >
                  {step === 0 && <StepService selected={service} onSelect={setService} />}
                  {step === 1 && service && (
                    <StepForm
                      service={service}
                      data={data}
                      errors={errors}
                      onChange={(name, value) => {
                        setData((d) => ({ ...d, [name]: value }));
                        if (errors[name]) setErrors((e) => ({ ...e, [name]: false }));
                      }}
                    />
                  )}
                  {step === 2 && service && <StepSummary service={service} data={data} />}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mq__foot">
              {step > 0 && (
                <button type="button" onClick={handleBack} className="mq__prev">
                  <ArrowLeft />
                  {step === 2 ? "Voltar e editar" : "Voltar"}
                </button>
              )}
              <button
                type="button"
                onClick={step < 2 ? handleNext : handleSend}
                disabled={step === 0 ? !canContinueStep1 : step === 1 ? !canContinueStep2 : false}
                className="mx-btn"
              >
                {step < 2 ? "Continuar" : "Enviar pelo WhatsApp"}
                <i />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* Símbolos próprios: forma em prata com uma única peça azul. */
function Glyph({ name }: { name: ServiceKey }) {
  return (
    <svg className={`mq-glyph mq-glyph--${name}`} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={`mq-${name}`} x1="0" y1="0" x2=".7" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#8E95A5" />
        </linearGradient>
      </defs>
      <g fill={`url(#mq-${name})`}>
        {name === "audiovisual" && (
          <>
            <rect x="3" y="14" width="40" height="36" rx="9" />
            <path
              className="b"
              d="M47 29.500L58 21.500A2 2 0 0 1 61 23V41A2 2 0 0 1 58 42.500L47 34.500Z"
            />
            <circle className="k" cx="14" cy="25" r="3.500" />
          </>
        )}
        {name === "sites" && (
          <>
            <path d="M12 9H52A9 9 0 0 1 61 18V22H3V18A9 9 0 0 1 12 9Z" />
            <path d="M3 25H61V46A9 9 0 0 1 52 55H12A9 9 0 0 1 3 46Z" />
            <path className="b" d="M31 32L57 43L46 47L42 58Z" />
          </>
        )}
        {name === "sistemas" && (
          <>
            <rect x="4" y="4" width="26" height="26" rx="7" />
            <rect x="4" y="34" width="26" height="26" rx="7" />
            <rect x="34" y="34" width="26" height="26" rx="7" />
            <rect className="b" x="34" y="4" width="26" height="26" rx="7" />
          </>
        )}
        {name === "criativos" && (
          <>
            <rect className="s" x="8" y="9" width="28" height="46" rx="7" />
            <rect className="f" x="24" y="5" width="32" height="54" rx="8" />
            <path
              className="b"
              d="M35 24.500A1.500 1.500 0 0 1 37.300 23.200L48 30.700A1.500 1.500 0 0 1 48 33.300L37.300 40.800A1.500 1.500 0 0 1 35 39.500Z"
            />
          </>
        )}
      </g>
    </svg>
  );
}

/* ---------------- Step 1: choose service ---------------- */
function StepService({
  selected,
  onSelect,
}: {
  selected: ServiceKey | null;
  onSelect: (s: ServiceKey) => void;
}) {
  return (
    <div>
      <h2>Qual serviço você procura?</h2>
      <div className="mq-services">
        {services.map((s) => (
          <button
            type="button"
            key={s.key}
            onClick={() => onSelect(s.key)}
            aria-pressed={selected === s.key}
          >
            <Glyph name={s.key} />
            <strong>{s.title}</strong>
            <span>{s.desc}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Step 2: form ---------------- */
function StepForm({
  service,
  data,
  errors,
  onChange,
}: {
  service: ServiceKey;
  data: FormData;
  errors: Record<string, boolean>;
  onChange: (name: string, value: string) => void;
}) {
  const sections = schemas[service];
  return (
    <div>
      <h2>{serviceLabels[service]}</h2>
      <p className="mq-lead">Preencha as informações abaixo para prosseguir.</p>

      <div className="mt-6 space-y-6">
        {sections.map((section) => (
          <div key={section.title}>
            <div className="mq-section">{section.title}</div>
            <div className="space-y-4">
              {section.fields.map((f) => (
                <Field
                  key={f.name}
                  field={f}
                  value={data[f.name] || ""}
                  error={!!errors[f.name]}
                  onChange={(v) => onChange(f.name, v)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Field({
  field,
  value,
  error,
  onChange,
}: {
  field: FieldDef;
  value: string;
  error: boolean;
  onChange: (v: string) => void;
}) {
  const baseInput = `mq-input ${error ? "is-error" : ""}`;

  return (
    <div>
      <label htmlFor={`mq-${field.name}`} className="mq-label">
        {field.label}
        {field.required && <span> *</span>}
      </label>

      {field.type === "text" && (
        <input
          id={`mq-${field.name}`}
          type="text"
          value={value}
          onChange={(e) => onChange(sanitizeInput(e.target.value, MAX_FIELD_LENGTH))}
          placeholder={field.placeholder}
          maxLength={MAX_FIELD_LENGTH}
          autoComplete="off"
          spellCheck={false}
          className={baseInput}
        />
      )}

      {field.type === "textarea" && (
        <textarea
          id={`mq-${field.name}`}
          value={value}
          onChange={(e) => onChange(sanitizeInput(e.target.value, MAX_TEXTAREA_LENGTH))}
          placeholder={field.placeholder}
          rows={4}
          maxLength={MAX_TEXTAREA_LENGTH}
          className={baseInput}
        />
      )}

      {field.type === "radio" && field.options && (
        <div className="flex flex-wrap gap-2">
          {field.options.map((opt) => {
            const active = value === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => onChange(opt)}
                aria-pressed={active}
                className="mq-chip"
              >
                {opt}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ---------------- Step 3: summary ---------------- */
function StepSummary({ service, data }: { service: ServiceKey; data: FormData }) {
  const fields = schemas[service].flatMap((s) => s.fields);

  return (
    <div>
      <h2>Confirme seu pedido</h2>
      <p className="mq-lead">Revise as informações antes de enviar pelo WhatsApp.</p>

      <div className="mq-summary">
        <div className="mq-summary__top">
          <Glyph name={service} />
          <strong>{serviceLabels[service]}</strong>
        </div>
        <dl>
          {fields.map((f) => {
            const val = data[f.name];
            if (!val) return null;
            return (
              <div key={f.name}>
                <dt>{f.label}</dt>
                <dd>{val}</dd>
              </div>
            );
          })}
        </dl>
      </div>
    </div>
  );
}
