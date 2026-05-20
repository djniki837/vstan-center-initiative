import { useState } from "react";
import Icon from "@/components/ui/icon";

const HERO_IMG = "https://cdn.poehali.dev/projects/93b230e2-d313-41f4-a18e-1ef9f2dd0607/files/9cf5f662-8ac6-4163-8764-7b67dff83c02.jpg";
const GROUP_IMG = "https://cdn.poehali.dev/projects/93b230e2-d313-41f4-a18e-1ef9f2dd0607/files/6aea2f50-c223-413a-bef6-1dd60ac44f72.jpg";
const OFFICE_IMG = "https://cdn.poehali.dev/projects/93b230e2-d313-41f4-a18e-1ef9f2dd0607/files/4fa7c002-ca47-4c7f-a613-6c438128fdc9.jpg";

const navLinks = [
  { href: "#about", label: "О центре" },
  { href: "#services", label: "Услуги" },
  { href: "#news", label: "Новости" },
  { href: "#faq", label: "Вопросы и ответы" },
  { href: "#donate", label: "Помочь" },
  { href: "#gratitude", label: "Благодарности" },
  { href: "#contacts", label: "Контакты" },
];

const services = [
  {
    icon: "HeartHandshake",
    title: "Социальная адаптация",
    desc: "Помогаем людям вернуться к полноценной жизни в обществе, освоить бытовые и социальные навыки.",
  },
  {
    icon: "Brain",
    title: "Психологическая реабилитация",
    desc: "Индивидуальные и групповые занятия с психологами — восстановление эмоционального равновесия.",
  },
  {
    icon: "Users",
    title: "Групповая поддержка",
    desc: "Еженедельные группы взаимопомощи, где люди делятся опытом и поддерживают друг друга.",
  },
  {
    icon: "Briefcase",
    title: "Помощь в трудоустройстве",
    desc: "Содействие в поиске работы, составление резюме, подготовка к собеседованиям.",
  },
  {
    icon: "BookOpen",
    title: "Образовательные программы",
    desc: "Мастер-классы, тренинги и курсы для развития новых навыков и повышения уверенности.",
  },
  {
    icon: "Home",
    title: "Сопровождаемое проживание",
    desc: "Временное жильё и поддержка для тех, кто находится в трудной жизненной ситуации.",
  },
];

const faqs = [
  {
    q: "Кто может обратиться в центр «Встань»?",
    a: "В наш центр может обратиться любой человек, оказавшийся в трудной жизненной ситуации: после освобождения из мест лишения свободы, лечения от зависимости, бездомности, тяжёлой болезни или других жизненных кризисов.",
  },
  {
    q: "Все ли услуги платные?",
    a: "Большинство базовых услуг центра бесплатны благодаря государственной поддержке и пожертвованиям. Часть специализированных программ может быть платной — уточните у наших специалистов.",
  },
  {
    q: "Как записаться на приём?",
    a: "Вы можете позвонить по телефону, написать в мессенджер или прийти лично. Первичная консультация проводится без записи в рабочие дни с 9:00 до 17:00.",
  },
  {
    q: "Как долго длятся программы реабилитации?",
    a: "Продолжительность зависит от вашей ситуации и выбранной программы. Краткосрочные курсы — от 2 недель, долгосрочные программы сопровождения — до 12 месяцев.",
  },
  {
    q: "Сохраняется ли конфиденциальность?",
    a: "Да, абсолютно. Все данные о клиентах строго конфиденциальны. Мы работаем в соответствии с требованиями законодательства о защите персональных данных.",
  },
  {
    q: "Можно ли получить помощь дистанционно?",
    a: "Да, ряд консультаций и групповых встреч проводится онлайн. Свяжитесь с нами для уточнения формата, подходящего именно вам.",
  },
];

const gratitudes = [
  {
    name: "Марина К.",
    text: "Центр «Встань» буквально вернул меня к жизни. Специалисты помогли не только найти работу, но и поверить в себя снова. Спасибо всей команде!",
    year: "2024",
  },
  {
    name: "Алексей Р.",
    text: "Прошёл программу реабилитации после трудного периода. Здесь встретил людей, которые понимают. Благодаря центру у меня теперь стабильная жизнь и семья.",
    year: "2023",
  },
  {
    name: "Татьяна В.",
    text: "Профессиональные психологи, тёплая атмосфера и искреннее желание помочь. Я снова нашла себя и свой путь. Бесконечно благодарна!",
    year: "2024",
  },
  {
    name: "Дмитрий С.",
    text: "После выхода на свободу не знал, куда идти. Центр помог с жильём, документами и работой. Сейчас всё хорошо — строю новую жизнь.",
    year: "2023",
  },
];

const news = [
  {
    date: "12 мая 2026",
    title: "Открытие новой программы для молодёжи",
    desc: "Центр запускает специализированный курс социальной адаптации для молодых людей от 18 до 30 лет.",
  },
  {
    date: "3 апреля 2026",
    title: "Мастер-класс по трудоустройству",
    desc: "Провели бесплатный мастер-класс по составлению резюме и подготовке к собеседованию — 47 участников.",
  },
  {
    date: "18 марта 2026",
    title: "Центр получил грант Фонда поддержки НКО",
    desc: "Благодаря гранту расширяем программу сопровождаемого проживания ещё на 20 мест.",
  },
];

const DONATE_AMOUNTS = [300, 500, 1000, 2000, 5000];

const REQUISITES = [
  { label: "Получатель", value: "АНО «Центр социальной адаптации, реабилитации и реинтеграции «Встань»" },
  { label: "ИНН", value: "5902075998" },
  { label: "КПП", value: "590201001" },
  { label: "Расчётный счёт", value: "407038107291900000324" },
  { label: "Банк", value: "Филиал «Нижегородский» АО «Альфа-Банк»" },
  { label: "БИК", value: "042202824" },
  { label: "Корр. счёт", value: "30101810200000000824" },
  { label: "Назначение платежа", value: "Добровольное пожертвование" },
];

export default function Index() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [donateAmount, setDonateAmount] = useState(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [donateTab, setDonateTab] = useState<"card" | "bank">("card");
  const [copied, setCopied] = useState<string | null>(null);

  const finalAmount = customAmount ? Number(customAmount) : donateAmount;

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="min-h-screen texture-bg font-body">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#fdf8f3]/95 backdrop-blur-sm border-b border-[#e8d5c0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <a href="#home" className="flex items-center gap-2">
            <span className="font-display text-2xl font-semibold text-[#8b5a38]">Встань</span>
            <span className="hidden sm:block text-xs text-[#c09368] font-body leading-tight max-w-[140px]">центр социальной<br/>адаптации</span>
          </a>
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="nav-link text-sm text-[#5a3e28] hover:text-[#c0614a] transition-colors font-body font-medium">
                {l.label}
              </a>
            ))}
          </div>
          <a href="#contacts" className="hidden lg:inline-flex items-center gap-2 bg-[#c0614a] hover:bg-[#a8503b] text-white text-sm font-medium px-4 py-2 rounded-full transition-colors">
            <Icon name="Phone" size={14} />
            Позвонить
          </a>
          <button
            className="lg:hidden p-2 rounded-md text-[#5a3e28]"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? "X" : "Menu"} size={22} />
          </button>
        </div>
        {menuOpen && (
          <div className="lg:hidden bg-[#fdf8f3] border-t border-[#e8d5c0] px-4 py-4 flex flex-col gap-3">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-[#5a3e28] hover:text-[#c0614a] py-1">
                {l.label}
              </a>
            ))}
            <a href="#contacts" className="mt-2 inline-flex items-center justify-center gap-2 bg-[#c0614a] text-white text-sm font-medium px-4 py-2 rounded-full">
              <Icon name="Phone" size={14} />
              Позвонить
            </a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="home" className="pt-16 min-h-screen flex items-center relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={HERO_IMG} alt="Центр Встань" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#fdf8f3] via-[#fdf8f3]/80 to-[#fdf8f3]/40" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block text-xs font-body font-semibold tracking-widest text-[#c0614a] uppercase mb-4 animate-fade-in-up">
              АНО «Встань»
            </span>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold leading-tight text-[#3d2414] mb-6 animate-fade-in-up delay-100">
              Каждый<br/>
              <em className="italic text-[#c0614a]">заслуживает</em><br/>
              нового начала
            </h1>
            <p className="font-body text-lg text-[#5a3e28] leading-relaxed mb-8 max-w-lg animate-fade-in-up delay-200">
              Мы помогаем людям, оказавшимся в трудной ситуации, вернуться к полноценной жизни — с заботой, уважением и профессиональной поддержкой.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in-up delay-300">
              <a href="#services" className="inline-flex items-center gap-2 bg-[#c0614a] hover:bg-[#a8503b] text-white font-medium px-6 py-3 rounded-full transition-all hover:shadow-lg">
                Наши услуги
                <Icon name="ArrowRight" size={16} />
              </a>
              <a href="#contacts" className="inline-flex items-center gap-2 border-2 border-[#c0614a] text-[#c0614a] hover:bg-[#c0614a] hover:text-white font-medium px-6 py-3 rounded-full transition-all">
                Получить помощь
              </a>
            </div>
            <div className="flex flex-wrap gap-8 mt-12 animate-fade-in-up delay-400">
              {[["500+", "человек прошли программы"], ["7 лет", "работы центра"], ["15+", "специалистов"]].map(([n, l]) => (
                <div key={n}>
                  <div className="font-display text-3xl font-semibold text-[#c0614a]">{n}</div>
                  <div className="text-sm text-[#7a5840] font-body">{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden lg:block relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl animate-fade-in delay-200">
              <img src={HERO_IMG} alt="Поддержка и реабилитация" className="w-full h-[500px] object-cover" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 animate-fade-in-up delay-500">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#f5ebe0] flex items-center justify-center">
                  <Icon name="Heart" size={18} className="text-[#c0614a]" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#3d2414]">Бесплатная помощь</div>
                  <div className="text-xs text-[#7a5840]">для всех нуждающихся</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-xl">
                <img src={GROUP_IMG} alt="Групповые занятия" className="w-full h-[450px] object-cover" />
              </div>
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-[#f5ebe0] rounded-full opacity-60" />
              <div className="absolute -bottom-6 -right-6 bg-[#5a7a62] text-white rounded-2xl p-5 shadow-xl">
                <div className="font-display text-4xl font-semibold">2017</div>
                <div className="text-sm font-body mt-1 opacity-90">год основания</div>
              </div>
            </div>
            <div>
              <span className="text-xs font-semibold tracking-widest text-[#c0614a] uppercase font-body">О нас</span>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#3d2414] mt-3 mb-6 leading-tight">
                Место, где<br/>
                <em className="italic">верят в людей</em>
              </h2>
              <p className="text-[#5a3e28] leading-relaxed mb-4">
                Автономная некоммерческая организация «Центр социальной адаптации, реабилитации и реинтеграции «Встань» основана в 2017 году командой профессионалов и неравнодушных людей.
              </p>
              <p className="text-[#5a3e28] leading-relaxed mb-6">
                Мы верим, что каждый человек способен изменить свою жизнь, если рядом есть поддержка. Наша миссия — дать эту поддержку: практическую, психологическую и социальную.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: "ShieldCheck", text: "Проверенные методики" },
                  { icon: "GraduationCap", text: "Сертифицированные специалисты" },
                  { icon: "Handshake", text: "Партнёрство с государством" },
                  { icon: "Star", text: "Без осуждения и оценок" },
                ].map(({ icon, text }) => (
                  <div key={text} className="flex items-center gap-3 bg-[#fdf8f3] rounded-xl p-3">
                    <div className="w-8 h-8 rounded-lg bg-[#f5ebe0] flex items-center justify-center flex-shrink-0">
                      <Icon name={icon} fallback="Circle" size={16} className="text-[#c0614a]" />
                    </div>
                    <span className="text-sm font-body font-medium text-[#3d2414]">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 texture-bg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="text-xs font-semibold tracking-widest text-[#c0614a] uppercase font-body">Чем мы помогаем</span>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#3d2414] mt-3 leading-tight">
              Наши услуги
            </h2>
            <p className="text-[#7a5840] mt-4 max-w-xl mx-auto font-body">
              Комплексные программы поддержки для каждого, кто готов сделать первый шаг
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ icon, title, desc }) => (
              <div key={title} className="service-card bg-white rounded-2xl p-6 shadow-sm border border-[#e8d5c0]">
                <div className="w-12 h-12 rounded-xl bg-[#f5ebe0] flex items-center justify-center mb-4">
                  <Icon name={icon} fallback="Circle" size={22} className="text-[#c0614a]" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#3d2414] mb-2">{title}</h3>
                <p className="text-sm text-[#7a5840] leading-relaxed font-body">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section id="news" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <span className="text-xs font-semibold tracking-widest text-[#c0614a] uppercase font-body">Новости</span>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#3d2414] mt-3">
                Жизнь центра
              </h2>
            </div>
            <a href="#contacts" className="text-sm font-body font-medium text-[#c0614a] hover:underline flex items-center gap-1">
              Все новости <Icon name="ArrowRight" size={14} />
            </a>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map(({ date, title, desc }) => (
              <div key={title} className="group bg-[#fdf8f3] border border-[#e8d5c0] rounded-2xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <div className="h-2 bg-gradient-to-r from-[#c0614a] to-[#d4836b]" />
                <div className="p-6">
                  <div className="text-xs font-body text-[#c0614a] font-semibold mb-2">{date}</div>
                  <h3 className="font-display text-xl font-semibold text-[#3d2414] mb-2 group-hover:text-[#c0614a] transition-colors">{title}</h3>
                  <p className="text-sm text-[#7a5840] font-body leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 texture-bg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-widest text-[#c0614a] uppercase font-body">FAQ</span>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#3d2414] mt-3">
              Частые вопросы
            </h2>
            <p className="text-[#7a5840] mt-4 font-body">
              Ответы на вопросы о наших программах и услугах
            </p>
          </div>
          <div className="space-y-3">
            {faqs.map(({ q, a }, i) => (
              <div key={i} className="bg-white rounded-2xl border border-[#e8d5c0] overflow-hidden shadow-sm">
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-body font-semibold text-[#3d2414] pr-4">{q}</span>
                  <div className={`flex-shrink-0 w-7 h-7 rounded-full bg-[#f5ebe0] flex items-center justify-center transition-transform duration-300 ${openFaq === i ? "rotate-45" : ""}`}>
                    <Icon name="Plus" size={14} className="text-[#c0614a]" />
                  </div>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 animate-fade-in">
                    <p className="text-[#5a3e28] font-body leading-relaxed text-sm border-t border-[#f5ebe0] pt-4">{a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DONATE */}
      <section id="donate" className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-widest text-[#c0614a] uppercase font-body">Поддержать центр</span>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#3d2414] mt-3">
              Помочь нам — значит<br/>
              <em className="italic text-[#c0614a]">помочь им</em>
            </h2>
            <p className="text-[#7a5840] mt-4 max-w-xl mx-auto font-body">
              Ваше пожертвование идёт напрямую на помощь людям — жильё, питание, консультации специалистов и программы реабилитации.
            </p>
          </div>

          <div className="bg-[#fdf8f3] rounded-3xl border border-[#e8d5c0] overflow-hidden shadow-sm">
            {/* Tabs */}
            <div className="flex border-b border-[#e8d5c0]">
              <button
                onClick={() => setDonateTab("card")}
                className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-body font-semibold transition-colors ${donateTab === "card" ? "bg-white text-[#c0614a] border-b-2 border-[#c0614a]" : "text-[#7a5840] hover:text-[#3d2414]"}`}
              >
                <Icon name="CreditCard" size={16} />
                Онлайн-оплата
              </button>
              <button
                onClick={() => setDonateTab("bank")}
                className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-body font-semibold transition-colors ${donateTab === "bank" ? "bg-white text-[#c0614a] border-b-2 border-[#c0614a]" : "text-[#7a5840] hover:text-[#3d2414]"}`}
              >
                <Icon name="Building2" size={16} />
                Банковский перевод
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {donateTab === "card" ? (
                <div className="grid lg:grid-cols-2 gap-8 items-start">
                  <div>
                    <p className="text-sm font-body font-semibold text-[#7a5840] uppercase tracking-wide mb-4">Выберите сумму</p>
                    <div className="flex flex-wrap gap-3 mb-4">
                      {DONATE_AMOUNTS.map((a) => (
                        <button
                          key={a}
                          onClick={() => { setDonateAmount(a); setCustomAmount(""); }}
                          className={`px-5 py-2.5 rounded-full text-sm font-body font-semibold border-2 transition-all ${
                            donateAmount === a && !customAmount
                              ? "bg-[#c0614a] border-[#c0614a] text-white shadow-md"
                              : "border-[#e8d5c0] text-[#5a3e28] hover:border-[#c0614a]"
                          }`}
                        >
                          {a.toLocaleString("ru")} ₽
                        </button>
                      ))}
                    </div>
                    <div>
                      <label className="text-xs font-body font-semibold text-[#7a5840] uppercase tracking-wide mb-1 block">Или введите свою сумму</label>
                      <div className="relative">
                        <input
                          type="number"
                          min="10"
                          placeholder="Любая сумма"
                          value={customAmount}
                          onChange={(e) => { setCustomAmount(e.target.value); }}
                          className="w-full border border-[#e8d5c0] bg-white rounded-xl px-4 py-3 pr-10 text-sm font-body text-[#3d2414] placeholder:text-[#b0906e] focus:outline-none focus:ring-2 focus:ring-[#c0614a]/30 focus:border-[#c0614a]"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#b0906e] font-body text-sm">₽</span>
                      </div>
                    </div>
                    <div className="mt-4 bg-[#f5ebe0] rounded-xl p-4 flex gap-3">
                      <Icon name="Info" size={16} className="text-[#c0614a] flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-[#7a5840] font-body leading-relaxed">
                        На <strong className="text-[#3d2414]">{(finalAmount || 0).toLocaleString("ru")} ₽</strong> можно купить продукты питания на неделю для одного подопечного центра.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4">
                    <div className="bg-white rounded-2xl border border-[#e8d5c0] p-5">
                      <div className="text-xs font-body text-[#7a5840] mb-1">Итого к оплате</div>
                      <div className="font-display text-4xl font-semibold text-[#c0614a]">{(finalAmount || 0).toLocaleString("ru")} ₽</div>
                    </div>
                    <button className="w-full bg-[#c0614a] hover:bg-[#a8503b] text-white font-body font-semibold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 text-base shadow-md">
                      <Icon name="Heart" size={18} />
                      Пожертвовать {(finalAmount || 0).toLocaleString("ru")} ₽
                    </button>
                    <div className="flex items-center justify-center gap-4 text-xs text-[#b0906e] font-body">
                      <span className="flex items-center gap-1"><Icon name="Lock" size={12} /> Безопасная оплата</span>
                      <span className="flex items-center gap-1"><Icon name="ShieldCheck" size={12} /> SSL-шифрование</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-sm font-body text-[#5a3e28] mb-6">
                    Переведите пожертвование напрямую на расчётный счёт организации. Скопируйте реквизиты и используйте их в интернет-банке.
                  </p>
                  <div className="space-y-3">
                    {REQUISITES.map(({ label, value }) => (
                      <div key={label} className="flex items-start justify-between gap-4 bg-white rounded-xl border border-[#e8d5c0] px-4 py-3">
                        <div className="min-w-0">
                          <div className="text-xs text-[#7a5840] font-body">{label}</div>
                          <div className="text-sm font-body font-medium text-[#3d2414] break-words">{value}</div>
                        </div>
                        <button
                          onClick={() => copyToClipboard(value, label)}
                          className="flex-shrink-0 w-8 h-8 rounded-lg bg-[#f5ebe0] hover:bg-[#e8d5c0] flex items-center justify-center transition-colors"
                          title="Скопировать"
                        >
                          <Icon name={copied === label ? "Check" : "Copy"} size={14} className={copied === label ? "text-[#5a7a62]" : "text-[#c0614a]"} />
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 bg-[#f5ebe0] rounded-xl p-4 flex gap-3">
                    <Icon name="Info" size={16} className="text-[#c0614a] flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-[#7a5840] font-body leading-relaxed">
                      После перевода вы можете прислать подтверждение платежа на <strong className="text-[#3d2414]">info@vstan-center.ru</strong> — мы отправим официальное письмо о принятии пожертвования.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Impact stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
            {[
              { amount: "300 ₽", desc: "продукты на день" },
              { amount: "500 ₽", desc: "консультация психолога" },
              { amount: "1 000 ₽", desc: "неделя питания" },
              { amount: "5 000 ₽", desc: "месяц программы" },
            ].map(({ amount, desc }) => (
              <div key={amount} className="text-center bg-[#fdf8f3] rounded-2xl border border-[#e8d5c0] p-4">
                <div className="font-display text-2xl font-semibold text-[#c0614a]">{amount}</div>
                <div className="text-xs text-[#7a5840] font-body mt-1">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GRATITUDE */}
      <section id="gratitude" className="py-24 bg-[#3d2414] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={OFFICE_IMG} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-widest text-[#d4836b] uppercase font-body">Отзывы</span>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#fdf8f3] mt-3">
              Благодарности
            </h2>
            <p className="text-[#d4b896] mt-4 font-body">
              Слова людей, которым мы помогли
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {gratitudes.map(({ name, text, year }) => (
              <div key={name} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[1,2,3,4,5].map((s) => (
                    <Icon key={s} name="Star" size={14} className="text-[#d4836b] fill-[#d4836b]" />
                  ))}
                </div>
                <p className="text-[#f5ebe0] font-body leading-relaxed mb-4 italic">"{text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#c0614a] flex items-center justify-center text-white font-display font-semibold">
                    {name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-body font-semibold text-[#fdf8f3]">{name}</div>
                    <div className="text-xs text-[#d4b896] font-body">{year}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTS */}
      <section id="contacts" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <span className="text-xs font-semibold tracking-widest text-[#c0614a] uppercase font-body">Контакты</span>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#3d2414] mt-3 mb-6">
                Мы рядом.<br/>
                <em className="italic">Напишите нам</em>
              </h2>
              <p className="text-[#5a3e28] leading-relaxed mb-8 font-body">
                Не откладывайте — первый шаг всегда самый важный. Наши специалисты готовы ответить на любые вопросы без осуждения.
              </p>
              <div className="space-y-5">
                {[
                  { icon: "Phone", label: "Телефон", value: "+7 (967) 546-86-31" },
                  { icon: "Mail", label: "Электронная почта", value: "vstan59@yandex.ru" },
                  { icon: "MapPin", label: "Адрес", value: "г. Пермь, ул. Ленина, д. 50, оф. 52" },
                  { icon: "Clock", label: "Режим работы", value: "Пн–Пт: 9:00–18:00, Сб: 10:00–15:00" },
                ].map(({ icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#f5ebe0] flex items-center justify-center flex-shrink-0">
                      <Icon name={icon} fallback="Circle" size={18} className="text-[#c0614a]" />
                    </div>
                    <div>
                      <div className="text-xs text-[#7a5840] font-body">{label}</div>
                      <div className="text-[#3d2414] font-body font-medium">{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-[#fdf8f3] rounded-3xl p-8 border border-[#e8d5c0] shadow-sm">
              <h3 className="font-display text-2xl font-semibold text-[#3d2414] mb-6">Оставьте заявку</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-body font-semibold text-[#7a5840] uppercase tracking-wide mb-1 block">Ваше имя</label>
                  <input
                    type="text"
                    placeholder="Как вас зовут?"
                    className="w-full border border-[#e8d5c0] bg-white rounded-xl px-4 py-3 text-sm font-body text-[#3d2414] placeholder:text-[#b0906e] focus:outline-none focus:ring-2 focus:ring-[#c0614a]/30 focus:border-[#c0614a]"
                  />
                </div>
                <div>
                  <label className="text-xs font-body font-semibold text-[#7a5840] uppercase tracking-wide mb-1 block">Телефон</label>
                  <input
                    type="tel"
                    placeholder="+7 (___) ___-__-__"
                    className="w-full border border-[#e8d5c0] bg-white rounded-xl px-4 py-3 text-sm font-body text-[#3d2414] placeholder:text-[#b0906e] focus:outline-none focus:ring-2 focus:ring-[#c0614a]/30 focus:border-[#c0614a]"
                  />
                </div>
                <div>
                  <label className="text-xs font-body font-semibold text-[#7a5840] uppercase tracking-wide mb-1 block">Сообщение</label>
                  <textarea
                    rows={4}
                    placeholder="Опишите вашу ситуацию или задайте вопрос..."
                    className="w-full border border-[#e8d5c0] bg-white rounded-xl px-4 py-3 text-sm font-body text-[#3d2414] placeholder:text-[#b0906e] focus:outline-none focus:ring-2 focus:ring-[#c0614a]/30 focus:border-[#c0614a] resize-none"
                  />
                </div>
                <button className="w-full bg-[#c0614a] hover:bg-[#a8503b] text-white font-body font-semibold py-3 rounded-xl transition-colors text-sm">
                  Отправить заявку
                </button>
                <p className="text-xs text-[#b0906e] text-center font-body">
                  Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#3d2414] text-[#d4b896] py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-display text-2xl font-semibold text-[#fdf8f3]">Встань</div>
            <div className="text-xs font-body mt-1">АНО «Центр социальной адаптации, реабилитации и реинтеграции «Встань»</div>
          </div>
          <div className="text-xs font-body text-center sm:text-right">
            <div>© 2017–2026. Все права защищены.</div>
            <div className="mt-1 text-[#c09368]">Некоммерческая организация</div>
          </div>
        </div>
      </footer>
    </div>
  );
}