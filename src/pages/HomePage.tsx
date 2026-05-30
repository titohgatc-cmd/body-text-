import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Check, ArrowDown, AlignJustify, X, Menu } from 'lucide-react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function HomePage() {
  const [isNavOpen, setIsNavOpen] = useState(false);

  // Tracker State
  const [trackerState, setTrackerState] = useState(() => {
    try {
      const saved = localStorage.getItem('body-tone-tracker');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return {
      workouts: Array(12).fill(null).map((_, i) => ({
        id: i + 1,
        date: '',
        energyBefore: 0,
        energyAfter: 0,
        difficulty: 0,
        mood: '',
        done: false
      })),
      habits: [
        { name: '7000–10000 шагов', days: Array(7).fill(false) },
        { name: 'Вода 1,5–2 л', days: Array(7).fill(false) },
        { name: 'Белок в каждом приеме пищи', days: Array(7).fill(false) },
        { name: 'Сон 7–8 часов', days: Array(7).fill(false) }
      ],
      notes: ''
    };
  });

  useEffect(() => {
    localStorage.setItem('body-tone-tracker', JSON.stringify(trackerState));
  }, [trackerState]);

  const updateWorkout = (index: number, field: string, value: any) => {
    const newWorkouts = [...trackerState.workouts];
    newWorkouts[index] = { ...newWorkouts[index], [field]: value };
    setTrackerState({ ...trackerState, workouts: newWorkouts });
  };

  const updateHabit = (habitIndex: number, dayIndex: number, value: boolean) => {
    const newHabits = [...trackerState.habits];
    newHabits[habitIndex].days[dayIndex] = value;
    setTrackerState({ ...trackerState, habits: newHabits });
  };

  const scrollTo = (id: string) => {
    setIsNavOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-background min-h-[100dvh] text-foreground font-sans overflow-x-hidden">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border transition-all">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-bold tracking-widest uppercase text-lg cursor-pointer text-foreground" onClick={() => scrollTo('hero')}>
            BODY TONE
          </div>
          
          <div className="hidden md:flex gap-8 text-sm font-semibold tracking-wide uppercase">
            <button onClick={() => scrollTo('overview')} className="hover:text-primary transition-colors">Программа</button>
            <button onClick={() => scrollTo('workouts')} className="hover:text-primary transition-colors">Тренировки</button>
            <button onClick={() => scrollTo('calendar')} className="hover:text-primary transition-colors">Календарь</button>
            <button onClick={() => scrollTo('tracker')} className="hover:text-primary transition-colors">Трекер</button>
            <button onClick={() => scrollTo('recommendations')} className="hover:text-primary transition-colors">Рекомендации</button>
          </div>

          <button className="md:hidden text-foreground" onClick={() => setIsNavOpen(!isNavOpen)} data-testid="button-menu">
            {isNavOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isNavOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-background border-b border-border shadow-lg flex flex-col p-6 gap-4 font-semibold tracking-wide uppercase text-sm">
            <button onClick={() => scrollTo('overview')} className="text-left w-full py-2 border-b border-border/50">Программа</button>
            <button onClick={() => scrollTo('workouts')} className="text-left w-full py-2 border-b border-border/50">Тренировки</button>
            <button onClick={() => scrollTo('calendar')} className="text-left w-full py-2 border-b border-border/50">Календарь</button>
            <button onClick={() => scrollTo('tracker')} className="text-left w-full py-2 border-b border-border/50">Трекер</button>
            <button onClick={() => scrollTo('recommendations')} className="text-left w-full py-2">Рекомендации</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-[100dvh] flex flex-col justify-center bg-gradient-to-br from-[#141414] via-[#2a2a2a] to-[#3f4636] text-[#f7f2ea] px-6 pt-20 pb-12 overflow-hidden">
        {/* Decorative circle */}
        <div className="absolute top-[-100px] right-[-100px] w-[320px] h-[320px] rounded-full bg-[#b9965b]/20 blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto w-full relative z-10 flex flex-col items-start gap-8">
          <motion.div initial="hidden" animate="visible" variants={STAGGER_CONTAINER} className="max-w-3xl">
            <motion.div variants={FADE_UP} className="inline-block px-4 py-2 border border-[#b9965b] text-[#b9965b] rounded-full text-xs md:text-sm tracking-widest uppercase font-bold mb-6">
              4-недельная outdoor-программа
            </motion.div>
            
            <motion.h1 variants={FADE_UP} className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.95] mb-6">
              BODY TONE<br />OUTDOOR
            </motion.h1>

            <motion.p variants={FADE_UP} className="text-lg md:text-xl text-[#d8c3a5] max-w-2xl font-medium mb-12">
              12 тренировок на улице для подтянутого живота, сильных ног и округлых ягодиц
            </motion.p>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={STAGGER_CONTAINER} className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
            {[
              { label: "Формат", val: "3 тренировки в неделю" },
              { label: "Длительность", val: "45–60 минут" },
              { label: "Уровень", val: "Базовый" }
            ].map((stat, i) => (
              <motion.div key={i} variants={FADE_UP} className="border border-[#d8c3a5]/30 bg-white/5 backdrop-blur-sm p-6 rounded-2xl">
                <span className="block text-[#b9965b] text-xs uppercase tracking-widest font-bold mb-2">{stat.label}</span>
                <strong className="text-xl">{stat.val}</strong>
              </motion.div>
            ))}
          </motion.div>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }} className="mt-8 max-w-2xl text-white/70 text-sm md:text-base">
            Парк, стадион или спортивная площадка. Минимум инвентаря, понятная структура и постепенное увеличение нагрузки.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 1.5, duration: 1 }} 
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => scrollTo('overview')}
        >
          <span className="text-xs uppercase tracking-widest text-[#b9965b] font-bold">Листай вниз</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
            <ArrowDown className="text-[#b9965b] w-5 h-5" />
          </motion.div>
        </motion.div>
      </section>

      {/* Program Overview */}
      <section id="overview" className="py-24 px-6 max-w-6xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={STAGGER_CONTAINER}>
          <motion.span variants={FADE_UP} className="block text-primary text-xs uppercase tracking-widest font-bold mb-4">Быстрый старт</motion.span>
          <motion.h2 variants={FADE_UP} className="text-3xl md:text-4xl font-bold mb-4">Что тебя ждет в программе</motion.h2>
          <motion.p variants={FADE_UP} className="text-muted-foreground max-w-2xl mb-12">
            Эта программа построена по принципу постепенной нагрузки: сначала адаптация, затем укрепление и жиросжигание, затем тонус и выносливость.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {[
              { num: "Блок 1", title: "Адаптация", desc: "Тренировки 1–4. Включаем мышцы, укрепляем корпус, готовим суставы." },
              { num: "Блок 2", title: "Укрепление и жиросжигание", desc: "Тренировки 5–8. Увеличиваем нагрузку, активнее включаем ягодицы и пресс." },
              { num: "Блок 3", title: "Подтяжка и выносливость", desc: "Тренировки 9–12. Работаем над тонусом, формой и общей выносливостью." }
            ].map((block, i) => (
              <motion.div key={i} variants={FADE_UP} className="bg-card border border-border p-8 rounded-3xl shadow-sm">
                <h3 className="text-[#3f4636] font-bold text-xl mb-2">{block.num}</h3>
                <p className="font-bold text-lg mb-2">{block.title}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{block.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div variants={FADE_UP} className="bg-primary/10 border-l-4 border-primary p-8 rounded-r-3xl mb-16">
            <p className="text-xl md:text-2xl font-medium leading-relaxed italic">
              "Главная цель — не идеальная тренировка, а регулярность. Двигайся в своем темпе, но не останавливайся."
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div variants={FADE_UP} className="bg-[#141414] text-[#f7f2ea] p-8 rounded-3xl">
              <h3 className="text-[#d8c3a5] text-xl font-bold mb-6">Перед каждой тренировкой</h3>
              <ul className="space-y-4">
                {['Разминка 7–10 минут', 'Быстрая ходьба 5 минут', 'Круги руками, тазом, коленями', 'Легкая суставная подготовка'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3"><Check className="text-[#b9965b] w-5 h-5 shrink-0" /> {item}</li>
                ))}
              </ul>
            </motion.div>
            <motion.div variants={FADE_UP} className="bg-card border border-border p-8 rounded-3xl">
              <h3 className="text-[#3f4636] text-xl font-bold mb-6">После тренировки</h3>
              <ul className="space-y-4">
                {['Растяжка 5–7 минут', 'Спокойное дыхание', 'Вода', 'Отметка в трекере'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3"><Check className="text-primary w-5 h-5 shrink-0" /> {item}</li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Training Overview */}
      <section id="workouts" className="py-24 px-6 max-w-6xl mx-auto border-t border-border">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={STAGGER_CONTAINER}>
          <motion.span variants={FADE_UP} className="block text-primary text-xs uppercase tracking-widest font-bold mb-4">Обзор тренировок</motion.span>
          <motion.h2 variants={FADE_UP} className="text-3xl md:text-4xl font-bold mb-4">12 тренировок по дням</motion.h2>
          <motion.p variants={FADE_UP} className="text-muted-foreground max-w-2xl mb-12">
            Сначала клиент видит всю карту программы: какая тренировка его ждет и на чем будет акцент.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { id: 1, title: "Старт и активация", desc: "Ноги, ягодицы, пресс, быстрая ходьба", tags: ["Адаптация", "45–55 мин"] },
              { id: 2, title: "Сила ног и корпуса", desc: "Паузы, болгарские выпады, интервальная ходьба", tags: ["Адаптация", "45–60 мин"] },
              { id: 3, title: "Ягодицы и пресс", desc: "Широкие приседания, махи, велосипед, лавка", tags: ["Адаптация", "45–60 мин"] },
              { id: 4, title: "Первый круг", desc: "Круговой формат на все тело", tags: ["Адаптация", "3 круга"] },
              { id: 5, title: "Жиросжигание", desc: "Присед с коленом, мост с паузой, джампинг джек", tags: ["Укрепление", "Интенсивнее"] },
              { id: 6, title: "Ягодицы плюс бег", desc: "Болгарские выпады, тяга, интервальный бег", tags: ["Укрепление", "Бег 15 мин"] },
              { id: 7, title: "4 круга тонуса", desc: "Ноги, ягодицы, планка, велосипед", tags: ["Укрепление", "4 круга"] },
              { id: 8, title: "Плие и ягодицы", desc: "Плие, зашагивания, махи, берпи без прыжка", tags: ["Укрепление", "Ягодицы"] },
              { id: 9, title: "Динамика", desc: "Прыжки, махи, высокий подъем колен", tags: ["Тонус", "Выносливость"] },
              { id: 10, title: "5 кругов силы", desc: "Круговая тренировка с акцентом на ноги и пресс", tags: ["Тонус", "5 кругов"] },
              { id: 11, title: "Силовая база", desc: "Болгарские выпады, плие, пресс, бег 20 минут", tags: ["Тонус", "Бег 20 мин"] },
              { id: 12, title: "Финальный огонь", desc: "Финальная жиросжигающая тренировка", tags: ["Финал", "5 кругов"] },
            ].map((workout, i) => (
              <motion.div key={workout.id} variants={FADE_UP} className="bg-card border border-border p-6 rounded-2xl shadow-sm flex flex-col justify-between">
                <div>
                  <div className="text-primary text-xs uppercase tracking-widest font-bold mb-2">Тренировка {workout.id}</div>
                  <h4 className="text-xl font-bold mb-2">{workout.title}</h4>
                  <p className="text-sm text-muted-foreground mb-6">{workout.desc}</p>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {workout.tags.map((tag, j) => (
                    <span key={j} className={`text-xs px-3 py-1 rounded-full font-medium ${j === 0 ? 'bg-primary/20 text-[#8a6832]' : 'bg-muted text-foreground'}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Detailed Workouts Accordion */}
        <div className="mt-24">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={STAGGER_CONTAINER}>
            <motion.span variants={FADE_UP} className="block text-primary text-xs uppercase tracking-widest font-bold mb-4">Тренировки</motion.span>
            <motion.h2 variants={FADE_UP} className="text-3xl md:text-4xl font-bold mb-8">Детальные тренировки</motion.h2>

            <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
              <AccordionItem value="item-1" className="border-border border bg-card rounded-2xl px-6 mb-4 overflow-hidden shadow-sm">
                <AccordionTrigger className="text-xl font-bold hover:no-underline py-6 text-left">Блок 1: Адаптация (тренировки 1–4)</AccordionTrigger>
                <AccordionContent className="pb-6">
                  <div className="space-y-8 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <div>
                      <h5 className="font-bold text-foreground text-lg mb-2">Тренировка 1 — Старт и активация</h5>
                      <p><strong className="text-foreground">Разминка:</strong> Ходьба быстрым шагом — 5 минут; Круги руками, тазом, коленями</p>
                      <p><strong className="text-foreground">Упражнения:</strong> Приседания 3×15 / Ягодичный мостик 3×15 / Выпады назад 3×10 на ногу / Планка 3×20 сек / Скручивания на пресс 3×15 / Шаги в сторону в полуприседе 3×20</p>
                      <p><strong className="text-foreground">Кардио:</strong> Быстрая ходьба — 10 минут</p>
                    </div>
                    <div className="h-px w-full bg-border" />
                    <div>
                      <h5 className="font-bold text-foreground text-lg mb-2">Тренировка 2 — Сила ног и корпуса</h5>
                      <p><strong className="text-foreground">Упражнения:</strong> Приседания с паузой внизу 3×12 / Болгарские выпады от лавки 3×10 / Подъем таза одной ногой 3×12 / Альпинист 3×20 сек / Боковая планка 2×20 сек / Подъем коленей стоя 3×20</p>
                      <p><strong className="text-foreground">Кардио:</strong> 1 минута быстрый шаг + 1 минута спокойный шаг × 10</p>
                    </div>
                    <div className="h-px w-full bg-border" />
                    <div>
                      <h5 className="font-bold text-foreground text-lg mb-2">Тренировка 3 — Ягодицы и пресс</h5>
                      <p><strong className="text-foreground">Упражнения:</strong> Широкие приседания 3×15 / Выпады вперед 3×10 / Махи ногой назад 3×15 / Велосипед на пресс 3×20 / Планка с касанием плеч 3×16 / Зашагивания на лавку 3×12</p>
                      <p><strong className="text-foreground">Кардио:</strong> легкий бег или быстрая ходьба — 12 минут</p>
                    </div>
                    <div className="h-px w-full bg-border" />
                    <div>
                      <h5 className="font-bold text-foreground text-lg mb-2">Тренировка 4 — Первый круг</h5>
                      <p><strong className="text-foreground">Формат:</strong> 3 круга. Отдых между кругами 60–90 секунд.</p>
                      <p><strong className="text-foreground">Упражнения:</strong> Приседания 15 / Выпады 12 / Ягодичный мост 15 / Скручивания 20 / Планка 30 сек / Бег на месте 40 сек</p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border-border border bg-card rounded-2xl px-6 mb-4 overflow-hidden shadow-sm">
                <AccordionTrigger className="text-xl font-bold hover:no-underline py-6 text-left">Блок 2: Укрепление и жиросжигание (тренировки 5–8)</AccordionTrigger>
                <AccordionContent className="pb-6">
                  <div className="space-y-8 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <div>
                      <h5 className="font-bold text-foreground text-lg mb-2">Тренировка 5 — Жиросжигание</h5>
                      <p><strong className="text-foreground">Упражнения:</strong> Присед + подъем колена 3×15 / Выпады в ходьбе 3×12 / Ягодичный мост с паузой 4×15 / Планка 3×35 сек / Альпинист 3×30 сек / Джампинг джек 3×30 сек</p>
                    </div>
                    <div className="h-px w-full bg-border" />
                    <div>
                      <h5 className="font-bold text-foreground text-lg mb-2">Тренировка 6 — Ягодицы плюс бег</h5>
                      <p><strong className="text-foreground">Упражнения:</strong> Болгарские выпады 4×10 / Румынская тяга с рюкзаком/бутылками 3×15 / Махи назад 3×20 / Скручивания + подъем ног 3×15 / Боковая планка 3×25 сек / Быстрые шаги в сторону 3×30 сек</p>
                      <p><strong className="text-foreground">Кардио:</strong> интервальный бег — 15 минут</p>
                    </div>
                    <div className="h-px w-full bg-border" />
                    <div>
                      <h5 className="font-bold text-foreground text-lg mb-2">Тренировка 7 — 4 круга тонуса</h5>
                      <p><strong className="text-foreground">Формат:</strong> 4 круга</p>
                      <p><strong className="text-foreground">Упражнения:</strong> Приседания 20 / Выпады назад 12 / Мостик 20 / Планка 30 сек / Велосипед 20 / Бег на месте 45 сек</p>
                    </div>
                    <div className="h-px w-full bg-border" />
                    <div>
                      <h5 className="font-bold text-foreground text-lg mb-2">Тренировка 8 — Плие и ягодицы</h5>
                      <p><strong className="text-foreground">Упражнения:</strong> Приседания плие 4×15 / Зашагивания на лавку 4×12 / Махи в сторону 3×20 / Подъем ног лежа 3×15 / Планка с подтягиванием колен 3×20 / Берпи без прыжка 3×10</p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border-border border bg-card rounded-2xl px-6 mb-4 overflow-hidden shadow-sm">
                <AccordionTrigger className="text-xl font-bold hover:no-underline py-6 text-left">Блок 3: Подтяжка и выносливость (тренировки 9–12)</AccordionTrigger>
                <AccordionContent className="pb-6">
                  <div className="space-y-8 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <div>
                      <h5 className="font-bold text-foreground text-lg mb-2">Тренировка 9 — Динамика</h5>
                      <p><strong className="text-foreground">Упражнения:</strong> Приседания с прыжком 3×12 / Выпады назад + мах 3×12 / Ягодичный мост одной ногой 3×15 / Планка 45 сек / Альпинист 40 сек / Бег с высоким подниманием колен 3×30 сек</p>
                    </div>
                    <div className="h-px w-full bg-border" />
                    <div>
                      <h5 className="font-bold text-foreground text-lg mb-2">Тренировка 10 — 5 кругов силы</h5>
                      <p><strong className="text-foreground">Формат:</strong> 5 кругов</p>
                      <p><strong className="text-foreground">Упражнения:</strong> Приседания 15 / Выпады 12 / Зашагивания 12 / Скручивания 20 / Планка 40 сек / Джампинг джек 40 сек</p>
                    </div>
                    <div className="h-px w-full bg-border" />
                    <div>
                      <h5 className="font-bold text-foreground text-lg mb-2">Тренировка 11 — Силовая база</h5>
                      <p><strong className="text-foreground">Упражнения:</strong> Болгарские выпады 4×12 / Плие-присед 4×15 / Махи назад в наклоне 3×20 / Подъем ног лежа 3×20 / Велосипед 3×25</p>
                      <p><strong className="text-foreground">Кардио:</strong> интервальный бег — 20 минут</p>
                    </div>
                    <div className="h-px w-full bg-border" />
                    <div>
                      <h5 className="font-bold text-foreground text-lg mb-2">Тренировка 12 — Финальная жиросжигающая</h5>
                      <p><strong className="text-foreground">Формат:</strong> 5 кругов</p>
                      <p><strong className="text-foreground">Упражнения:</strong> Приседания 20 / Выпады назад 15 / Ягодичный мост 20 / Альпинист 40 сек / Планка 45 сек / Бег на месте 1 мин</p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* Calendar Section */}
      <section id="calendar" className="py-24 px-6 max-w-6xl mx-auto border-t border-border">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={STAGGER_CONTAINER}>
          <motion.span variants={FADE_UP} className="block text-primary text-xs uppercase tracking-widest font-bold mb-4">Календарь</motion.span>
          <motion.h2 variants={FADE_UP} className="text-3xl md:text-4xl font-bold mb-4">План на 4 недели</motion.h2>
          <motion.p variants={FADE_UP} className="text-muted-foreground max-w-2xl mb-12">
            Рекомендуемый график: понедельник, среда, пятница или любые 3 дня в неделю с днем отдыха между тренировками.
          </motion.p>

          <motion.div variants={FADE_UP} className="overflow-x-auto mb-16 rounded-3xl border border-border shadow-sm bg-card">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-[#141414] text-[#f7f2ea]">
                  <th className="p-4 md:p-6 font-semibold">Неделя</th>
                  <th className="p-4 md:p-6 font-semibold">День 1</th>
                  <th className="p-4 md:p-6 font-semibold">День 2</th>
                  <th className="p-4 md:p-6 font-semibold">День 3</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  { w: "Неделя 1", sub: "Адаптация", t1: "Тренировка 1", t2: "Тренировка 2", t3: "Тренировка 3" },
                  { w: "Неделя 2", sub: "Переход к нагрузке", t1: "Тренировка 4", t2: "Тренировка 5", t3: "Тренировка 6" },
                  { w: "Неделя 3", sub: "Укрепление", t1: "Тренировка 7", t2: "Тренировка 8", t3: "Тренировка 9" },
                  { w: "Неделя 4", sub: "Финальный тонус", t1: "Тренировка 10", t2: "Тренировка 11", t3: "Тренировка 12" },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-muted/30 transition-colors">
                    <td className="p-4 md:p-6 border-r border-border align-top">
                      <strong className="block">{row.w}</strong>
                      <span className="text-sm text-muted-foreground">{row.sub}</span>
                    </td>
                    <td className="p-4 md:p-6 border-r border-border align-top">
                      <div className="flex items-center gap-2"><div className="w-4 h-4 border border-primary rounded" />{row.t1}</div>
                    </td>
                    <td className="p-4 md:p-6 border-r border-border align-top">
                      <div className="flex items-center gap-2"><div className="w-4 h-4 border border-primary rounded" />{row.t2}</div>
                    </td>
                    <td className="p-4 md:p-6 align-top">
                      <div className="flex items-center gap-2"><div className="w-4 h-4 border border-primary rounded" />{row.t3}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Отдых", desc: "Между упражнениями отдыхай 40–60 секунд. Между кругами — 60–90 секунд." },
              { title: "Темп", desc: "Комфортный, но с ощущением нагрузки. Последние повторения должны даваться сложнее." },
              { title: "Боль", desc: "Острая боль — сигнал остановиться. Легкое мышечное жжение допустимо." },
              { title: "Прогресс", desc: "Главный показатель — регулярность, самочувствие и контроль техники." },
            ].map((card, i) => (
              <motion.div key={i} variants={FADE_UP} className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                <h4 className="font-bold text-[#3f4636] mb-3">{card.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Tracker Section (Interactive) */}
      <section id="tracker" className="py-24 px-6 max-w-6xl mx-auto border-t border-border">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={STAGGER_CONTAINER}>
          <motion.span variants={FADE_UP} className="block text-primary text-xs uppercase tracking-widest font-bold mb-4">Трекер</motion.span>
          <motion.h2 variants={FADE_UP} className="text-3xl md:text-4xl font-bold mb-4">Трекер самочувствия и прогресса</motion.h2>
          <motion.p variants={FADE_UP} className="text-muted-foreground max-w-2xl mb-12">
            Заполняй после каждой тренировки. Это помогает отслеживать не только результат, но и реакцию организма на нагрузку.
          </motion.p>

          {/* Workout Tracker */}
          <motion.div variants={FADE_UP} className="overflow-x-auto mb-12 rounded-3xl border border-border shadow-sm bg-card">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-[#3f4636] text-[#f7f2ea]">
                  <th className="p-4 text-sm font-semibold">№</th>
                  <th className="p-4 text-sm font-semibold">Дата</th>
                  <th className="p-4 text-sm font-semibold text-center">Энергия до</th>
                  <th className="p-4 text-sm font-semibold text-center">Энергия после</th>
                  <th className="p-4 text-sm font-semibold text-center">Сложность</th>
                  <th className="p-4 text-sm font-semibold">Настроение</th>
                  <th className="p-4 text-sm font-semibold text-center">Выполнено</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {trackerState.workouts.map((workout, index) => (
                  <tr key={index} className="hover:bg-muted/30">
                    <td className="p-4 font-bold border-r border-border">{workout.id}</td>
                    <td className="p-4 border-r border-border">
                      <input 
                        type="date" 
                        value={workout.date}
                        onChange={(e) => updateWorkout(index, 'date', e.target.value)}
                        className="bg-transparent border-none outline-none text-foreground w-full cursor-pointer"
                        data-testid={`input-date-${workout.id}`}
                      />
                    </td>
                    <td className="p-4 border-r border-border text-center">
                      <div className="flex justify-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button key={star} onClick={() => updateWorkout(index, 'energyBefore', star)}>
                            <Star className={`w-4 h-4 ${workout.energyBefore >= star ? 'fill-primary text-primary' : 'text-border'}`} />
                          </button>
                        ))}
                      </div>
                    </td>
                    <td className="p-4 border-r border-border text-center">
                      <div className="flex justify-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button key={star} onClick={() => updateWorkout(index, 'energyAfter', star)}>
                            <Star className={`w-4 h-4 ${workout.energyAfter >= star ? 'fill-primary text-primary' : 'text-border'}`} />
                          </button>
                        ))}
                      </div>
                    </td>
                    <td className="p-4 border-r border-border text-center">
                      <div className="flex justify-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button key={star} onClick={() => updateWorkout(index, 'difficulty', star)}>
                            <Star className={`w-4 h-4 ${workout.difficulty >= star ? 'fill-destructive text-destructive' : 'text-border'}`} />
                          </button>
                        ))}
                      </div>
                    </td>
                    <td className="p-4 border-r border-border">
                      <input 
                        type="text" 
                        placeholder="Ок"
                        value={workout.mood}
                        onChange={(e) => updateWorkout(index, 'mood', e.target.value)}
                        className="bg-transparent border-none outline-none w-full placeholder:text-muted-foreground/50"
                        data-testid={`input-mood-${workout.id}`}
                      />
                    </td>
                    <td className="p-4 text-center">
                      <button 
                        onClick={() => updateWorkout(index, 'done', !workout.done)}
                        className={`w-6 h-6 rounded-md border-2 flex items-center justify-center mx-auto transition-colors ${workout.done ? 'bg-primary border-primary' : 'border-border bg-transparent'}`}
                        data-testid={`btn-done-${workout.id}`}
                      >
                        {workout.done && <Check className="w-4 h-4 text-white" />}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          {/* Habit Tracker */}
          <motion.h3 variants={FADE_UP} className="text-2xl font-bold mb-6">Трекер привычек</motion.h3>
          <motion.div variants={FADE_UP} className="overflow-x-auto mb-12 rounded-3xl border border-border shadow-sm bg-card">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-muted text-foreground">
                  <th className="p-4 text-sm font-semibold">Привычка</th>
                  {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map(day => (
                    <th key={day} className="p-4 text-sm font-semibold text-center">{day}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {trackerState.habits.map((habit, hIdx) => (
                  <tr key={hIdx} className="hover:bg-muted/30">
                    <td className="p-4 font-semibold border-r border-border">{habit.name}</td>
                    {habit.days.map((isDone, dIdx) => (
                      <td key={dIdx} className="p-4 border-r border-border text-center last:border-0">
                        <button 
                          onClick={() => updateHabit(hIdx, dIdx, !isDone)}
                          className={`w-5 h-5 rounded border-2 flex items-center justify-center mx-auto transition-colors ${isDone ? 'bg-[#3f4636] border-[#3f4636]' : 'border-border bg-transparent'}`}
                          data-testid={`btn-habit-${hIdx}-${dIdx}`}
                        >
                          {isDone && <Check className="w-3 h-3 text-white" />}
                        </button>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          <motion.div variants={FADE_UP}>
            <label className="block text-xl font-bold mb-4">Мои заметки:</label>
            <textarea 
              value={trackerState.notes}
              onChange={(e) => setTrackerState({ ...trackerState, notes: e.target.value })}
              placeholder="Как прошла неделя? Что получилось легко, а что далось с трудом?"
              className="w-full h-32 p-6 rounded-2xl border border-primary/30 bg-white/50 backdrop-blur outline-none focus:border-primary resize-none transition-colors shadow-sm"
              data-testid="input-notes"
            />
          </motion.div>

        </motion.div>
      </section>

      {/* Recommendations */}
      <section id="recommendations" className="py-24 px-6 max-w-6xl mx-auto border-t border-border">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={STAGGER_CONTAINER}>
          <motion.span variants={FADE_UP} className="block text-primary text-xs uppercase tracking-widest font-bold mb-4">Результат</motion.span>
          <motion.h2 variants={FADE_UP} className="text-3xl md:text-4xl font-bold mb-12">Рекомендации для лучшего эффекта</motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div variants={FADE_UP} className="bg-[#141414] text-[#f7f2ea] p-8 rounded-3xl">
              <h3 className="text-[#d8c3a5] text-xl font-bold mb-6">Чтобы быстрее уменьшить живот</h3>
              <ul className="space-y-4 text-sm md:text-base">
                <li className="flex items-start gap-3"><span className="text-[#b9965b] mt-1">•</span> Делай 7000–10000 шагов ежедневно</li>
                <li className="flex items-start gap-3"><span className="text-[#b9965b] mt-1">•</span> Добавляй белок в каждый прием пищи</li>
                <li className="flex items-start gap-3"><span className="text-[#b9965b] mt-1">•</span> Сократи сахар и сладкие напитки</li>
                <li className="flex items-start gap-3"><span className="text-[#b9965b] mt-1">•</span> Пей 1,5–2 литра воды в день</li>
                <li className="flex items-start gap-3"><span className="text-[#b9965b] mt-1">•</span> Спи 7–8 часов</li>
                <li className="flex items-start gap-3"><span className="text-[#b9965b] mt-1">•</span> Следи за умеренным дефицитом калорий</li>
              </ul>
            </motion.div>

            <motion.div variants={FADE_UP} className="bg-card border border-border p-8 rounded-3xl shadow-sm">
              <h3 className="text-[#3f4636] text-xl font-bold mb-6">Для подтянутых ягодиц</h3>
              <ul className="space-y-4 text-sm md:text-base text-muted-foreground">
                <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> Выполняй упражнения в полной амплитуде</li>
                <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> Чувствуй ягодицу в каждом повторении</li>
                <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> Добавляй резинку на тренировки</li>
                <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> После тренировки — растяжка и foam roll</li>
              </ul>
            </motion.div>

            <motion.div variants={FADE_UP} className="bg-card border border-border p-8 rounded-3xl shadow-sm">
              <h3 className="text-[#3f4636] text-xl font-bold mb-6">Питание вокруг тренировки</h3>
              <ul className="space-y-4 text-sm md:text-base text-muted-foreground">
                <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> За 1,5–2 часа до тренировки: углеводы + белок</li>
                <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> После тренировки: белок в течение 1–2 часов</li>
                <li className="flex items-start gap-3"><span className="text-primary mt-1">•</span> Избегай тренировок натощак</li>
              </ul>
            </motion.div>

            <motion.div variants={FADE_UP} className="bg-[#141414] text-[#f7f2ea] p-8 rounded-3xl">
              <h3 className="text-[#d8c3a5] text-xl font-bold mb-6">Восстановление</h3>
              <ul className="space-y-4 text-sm md:text-base">
                <li className="flex items-start gap-3"><span className="text-[#b9965b] mt-1">•</span> Спи 7–8 часов — мышцы растут ночью</li>
                <li className="flex items-start gap-3"><span className="text-[#b9965b] mt-1">•</span> В дни отдыха — ходьба 20–30 минут</li>
                <li className="flex items-start gap-3"><span className="text-[#b9965b] mt-1">•</span> Не пропускай заминку</li>
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-[#141414] text-white py-12 text-center border-t border-white/10">
        <h2 className="text-2xl font-black tracking-widest text-[#b9965b] mb-4">BODY TONE OUTDOOR</h2>
        <p className="text-[#d8c3a5] text-sm mb-8 max-w-md mx-auto px-6">Тренируйся регулярно, двигайся в своем темпе, наслаждайся процессом.</p>
        <div className="text-white/30 text-xs">
          © {new Date().getFullYear()} Body Tone Outdoor. Все права защищены.
        </div>
      </footer>

    </div>
  );
}
