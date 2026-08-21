/**
 * 内容层：把 /data 下的 JSON 以类型安全的方式暴露给组件。
 * 未来接入 CMS 或后端时，只需替换这里的实现，组件无需改动。
 */
import type { Locale } from '@/lib/i18n'

import hotelJson from '@/data/hotel.json'
import roomsJson from '@/data/rooms.json'
import experienceJson from '@/data/experience.json'
import exploreJson from '@/data/explore.json'
import faqJson from '@/data/faq.json'
import siteJson from '@/data/site.json'

/* ---------------- 类型定义（与 data/*.json 结构一致） ---------------- */

export interface HotelBrand {
  name: string
  nameLatin: string
  typeLabel: string
  cityLabel: string
  tagline: string
  slogan: string
}

export interface Manifesto {
  eyebrow: string
  title: string
  body: string
}

export interface Philosophy {
  eyebrow: string
  title: string
  items: { num: string; title: string; text: string }[]
}

export interface HotelContact {
  address: string
  phone: string
  email: string
  checkIn: string
  checkOut: string
}

export interface Room {
  id: string
  image: string
  zh: {
    name: string
    nameLatin: string
    tagline: string
    description: string
    size: string
    view: string
    bed: string
    notes: string[]
  }
  en: {
    name: string
    nameLatin: string
    tagline: string
    description: string
    size: string
    view: string
    bed: string
    notes: string[]
  }
}

export interface ExperienceItem {
  id: string
  image: string
  zh: { eyebrow: string; title: string; text: string }
  en: { eyebrow: string; title: string; text: string }
}

export interface ExplorePlace {
  id: string
  image: string
  zh: { num: string; name: string; text: string }
  en: { num: string; name: string; text: string }
}

export interface FaqItem {
  q: Record<Locale, string>
  a: Record<Locale, string>
}

/* ---------------- 基础本地化类型 ---------------- */

type L<T> = Record<Locale, T>

/* ---------------- 访问器 ---------------- */

export const content = {
  hotel: hotelJson,
  rooms: roomsJson,
  experience: experienceJson,
  explore: exploreJson,
  faq: faqJson,
  site: siteJson,
}

/** 品牌信息 */
export function brand(locale: Locale): HotelBrand {
  return hotelJson.brand[locale]
}

/** 首页宣言 */
export function manifesto(locale: Locale): Manifesto {
  return hotelJson.manifesto[locale]
}

/** 酒店故事 */
export function story(locale: Locale) {
  return hotelJson.story[locale]
}

/** 品牌理念 */
export function philosophy(locale: Locale): Philosophy {
  return hotelJson.philosophy[locale]
}

/** 服务理念 */
export function service(locale: Locale) {
  return hotelJson.service[locale]
}

/** 联系方式 */
export function contact(locale: Locale): HotelContact {
  return hotelJson.contact[locale]
}

/** 房型列表 */
export function rooms(locale: Locale) {
  const list = roomsJson.rooms
  return {
    intro: roomsJson.intro[locale],
    rooms: list.map((r) => ({ id: r.id, image: r.image, ...r[locale] })),
    amenities: roomsJson.amenities[locale],
  }
}

/** 入住体验 */
export function experiences(locale: Locale) {
  return {
    intro: experienceJson.intro[locale],
    items: experienceJson.items.map((it) => ({ id: it.id, image: it.image, ...it[locale] })),
  }
}

/** 城市探索 */
export function explore(locale: Locale) {
  return {
    intro: exploreJson.intro[locale],
    places: exploreJson.places.map((p) => ({ id: p.id, image: p.image, ...p[locale] })),
    itineraries: exploreJson.itineraries[locale],
  }
}

/** 常见问题 */
export function faq(locale: Locale) {
  return {
    eyebrow: faqJson.eyebrow,
    title: faqJson.title,
    items: faqJson.items.map((it) => ({ q: it.q[locale], a: it.a[locale] })),
  }
}

/** 导航（可含本地化标签） */
export function nav(locale: Locale) {
  return siteJson.nav[locale]
}

/** 底部站点文案 */
export function footer(locale: Locale) {
  return siteJson.footer[locale]
}

/** AI 助手文案 */
export function aiCopy(locale: Locale) {
  return siteJson.ai[locale]
}

/** 页面标题字典（meta.title 的页面名） */
export function pageTitles(locale: Locale) {
  return hotelJson.pageTitles[locale]
}
