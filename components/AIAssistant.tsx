'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CornerDownLeft, Sparkles, X } from 'lucide-react'
import { useLocale } from '@/components/LocaleProvider'
import { aiCopy, brand, contact, explore, manifesto, rooms } from '@/lib/content'
import { EASE } from '@/components/motion'

interface Msg {
  role: 'bot' | 'user'
  text: string
}

/**
 * AI 酒店顾问（概念演示）。
 * 当前为模拟回答：从 /data 数据中检索，展示「AI 原生酒店」形态。
 * 未来接入真实多模态大模型时，替换 buildAnswer 为 API 调用即可。
 */
export default function AIAssistant() {
  const locale = useLocale()
  const ai = aiCopy(locale)
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [messages, setMessages] = useState<Msg[]>([])
  const listRef = useRef<HTMLDivElement>(null)

  const b = brand(locale)
  const c = contact(locale)

  // 打开面板时展示欢迎语
  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ role: 'bot', text: ai.welcome }])
    }
  }, [open, messages.length, ai.welcome])

  // 新消息自动滚动到底部
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing])

  /* ---------- 模拟回答逻辑（数据驱动，可替换为真实 API） ---------- */
  function buildAnswer(q: string): string {
    const t = q.toLowerCase()
    const roomData = rooms(locale)
    const expData = explore(locale)
    const man = manifesto(locale)

    if (/(房型|房间|客房|room|suite|推荐.*住|住.*推荐|which)/.test(t)) {
      const top = roomData.rooms.slice(0, 2)
        .map((r) => `· ${r.name}（${r.size}）：${r.tagline}`)
        .join('\n')
      return `很高兴为你推荐。我们共有四款客房：\n\n${top}\n\n还有「${roomData.rooms[2].name}」与「${roomData.rooms[3].name}」适合更长或结伴的停留。每一间都面向安静与睡眠。`
    }

    if (/(义乌|怎么玩|周边|玩|explore|market|古镇|哪里|什么好)/.test(t)) {
      const top = expData.places.slice(0, 2)
        .map((p) => `· ${p.name}：${p.text}`)
        .join('\n')
      return `城市微度假的精彩在门外。推荐从这些开始：\n\n${top}\n\n更完整的 48 小时行程在「城市探索」页面可以查看。`
    }

    if (/(特色|特点|special|不同)/.test(t)) {
      return `蔚印象的三大特色：\n\n1. 空间美学——以光、木质与石材构筑的克制设计\n2. 城市微度假——不出城也能完成的身心逃离\n3. AI 原生体验——从智能客房到 AI 酒店顾问，让科技安静地服务生活`
    }

    if (/(早餐|breakfast|吃)/.test(t)) {
      return `晨光早餐从 6:00 至 10:30，随到随做，以本地时蔬与手工面点为主，包含在房费内。不赶时间，是这里唯一的要求。`
    }

    if (/(地址|位置|在哪|怎么去|address|location|how.*get|抵达)/.test(t)) {
      return `蔚印象位于 ${c.address}，地处城市中心，距义乌站约 15 分钟车程，距义乌机场约 20 分钟车程。到店前告诉我们，我们可以为你安排接送。`
    }

    if (/(预订|订房|book|reserve|价格|多少钱)/.test(t)) {
      return `目前本官网为品牌展示站，暂未开放在线预订。欢迎致电 ${c.phone} 或邮件 ${c.email}，我们的管家会协助你安排。`
    }

    // 默认介绍
    return `${b.name}是一座安放在义乌城市中的设计师酒店。${man.title.replace(/\n/g, ' ')} ${man.body}`
  }

  function respond(raw: string) {
    const text = raw.trim()
    if (!text || typing) return
    setMessages((m) => [...m, { role: 'user', text }])
    setInput('')
    setTyping(true)
    const answer = buildAnswer(text)
    window.setTimeout(() => {
      setMessages((m) => [...m, { role: 'bot', text: answer }])
      setTyping(false)
    }, 900)
  }

  function quick(key: string) {
    const labels: Record<string, string> = {
      intro: '介绍一下酒店',
      rooms: '推荐房型',
      explore: '义乌怎么玩',
      features: '有什么特色',
    }
    if (locale === 'en') {
      labels.intro = 'Introduce the hotel'
      labels.rooms = 'Recommend a room'
      labels.explore = 'What to do in Yiwu'
      labels.features = 'What makes it special'
    }
    respond(labels[key])
  }

  return (
    <>
      {/* 浮动入口按钮 */}
      <motion.button
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.8, ease: EASE }}
        onClick={() => setOpen((v) => !v)}
        aria-label={ai.buttonLabel}
        aria-expanded={open}
        className="fixed bottom-6 right-6 z-[60]"
      >
        <span className="absolute inset-0 rounded-full bg-sage/50 animate-pulse-ring" aria-hidden />
        <span
          className={`relative flex items-center gap-2 rounded-full px-5 py-3 text-[13px] tracking-[0.16em] backdrop-blur transition-colors duration-500 ${
            open ? 'bg-ink text-bone' : 'bg-paper/95 text-ink shadow-soft hover:bg-paper'
          }`}
        >
          {open ? <X className="size-4" strokeWidth={1.5} /> : <Sparkles className="size-4" strokeWidth={1.5} />}
          {ai.buttonLabel}
        </span>
      </motion.button>

      {/* 对话面板 */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="fixed bottom-24 right-6 z-[60] flex w-[min(92vw,400px)] flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-panel"
            role="dialog"
            aria-label={ai.panelTitle}
          >
            {/* 头部 */}
            <div className="flex items-center justify-between bg-ink px-5 py-4 text-bone">
              <div>
                <p className="font-display text-[17px] tracking-[0.05em]">{ai.panelTitle}</p>
                <p className="mt-0.5 text-[9px] tracking-[0.3em] text-bone/45">{ai.badge}</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="p-1 text-bone/60 transition-colors hover:text-bone"
                aria-label="关闭"
              >
                <X className="size-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* 消息区 */}
            <div ref={listRef} className="flex max-h-[46vh] min-h-[260px] flex-col gap-3 overflow-y-auto px-5 py-5">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className={`max-w-[85%] whitespace-pre-line rounded-xl px-4 py-3 text-[13px] leading-relaxed ${
                    m.role === 'bot'
                      ? 'self-start bg-paper-warm text-ink'
                      : 'self-end bg-ink text-bone'
                  }`}
                >
                  {m.text}
                </motion.div>
              ))}
              {typing && (
                <div className="flex items-center gap-1.5 self-start rounded-xl bg-paper-warm px-4 py-3">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="size-1.5 rounded-full bg-stone animate-breathe"
                      style={{ animationDelay: `${i * 0.25}s` }}
                    />
                  ))}
                  <span className="ml-1 text-[11px] text-stone">{ai.typing}</span>
                </div>
              )}
            </div>

            {/* 快捷问题 */}
            <div className="flex flex-wrap gap-2 px-5 pb-3">
              {ai.quick.map((item) => (
                <button
                  key={item.key}
                  onClick={() => quick(item.key)}
                  className="rounded-full border border-line px-3 py-1.5 text-[11.5px] text-ink/75 transition-colors hover:border-sage hover:text-ink"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* 输入区 */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                respond(input)
              }}
              className="flex items-center gap-2 border-t border-line px-4 py-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={ai.inputPlaceholder}
                aria-label={ai.inputPlaceholder}
                className="min-w-0 flex-1 bg-transparent text-[13px] text-ink outline-none placeholder:text-stone/70"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                className="text-ink/70 transition-colors hover:text-ink disabled:opacity-30"
                aria-label="发送"
              >
                <CornerDownLeft className="size-4" strokeWidth={1.5} />
              </button>
            </form>

            {/* 免责声明 */}
            <p className="border-t border-line/60 bg-paper-warm/60 px-5 py-2.5 text-[10px] leading-relaxed text-stone">
              {ai.disclaimer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
