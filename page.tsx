'use client'

import Image from 'next/image'
import Link from 'next/link'

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-20">
        <div className="max-w-md w-full text-center space-y-8">
          {/* Avatar */}
          <div className="flex justify-center">
            <div className="relative w-40 h-40 rounded-2xl overflow-hidden border-2 border-primary shadow-lg">
              <Image
                src="/avatar.png"
                alt="vaEntozz"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Name and Title */}
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">vaEntozz</h1>
            <p className="text-lg text-primary font-semibold">гейминг профиль</p>
            <p className="text-sm text-muted-foreground">Ростовская область • Геймер</p>
          </div>

          {/* Bio */}
          <p className="text-base text-foreground/80 leading-relaxed">
            Добро пожаловать! Я vaEntozz — геймер и создатель контента. Здесь вы найдёте все мои ссылки для связи и подписки.
          </p>

          {/* Nicknames */}
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Никнеймы</p>
            <div className="flex flex-wrap gap-2 justify-center">
              <span className="px-3 py-1 bg-primary/10 border border-primary text-primary text-sm rounded">
                vaEntozz
              </span>
              <span className="px-3 py-1 bg-primary/10 border border-primary text-primary text-sm rounded">
                vaento
              </span>
            </div>
          </div>

          {/* Birth Date */}
          <div className="space-y-3 pt-4 border-t border-border/30">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Дата рождения</p>
            <p className="text-lg font-semibold text-primary">24.05.2010</p>
          </div>
        </div>
      </section>

      {/* Footer - Info Section */}
      <section className="bg-accent/5 border-t border-border px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Telegram */}
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Профиль</p>
                <Link
                  href="https://t.me/vaentozz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors group"
                >
                  <span className="text-base">@vaentozz</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>

              {/* Steam */}
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Steam</p>
                <Link
                  href="https://steamcommunity.com/id/vaentozz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors group"
                >
                  <span className="text-base">vaentozz</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Channel */}
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Канал</p>
                <Link
                  href="https://t.me/vaeoz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors group"
                >
                  <span className="text-base">t.me/vaeoz</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>

              {/* Shop */}
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Магазин</p>
                <Link
                  href="https://t.me/+cbkrejSmqM05NWYy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors group"
                >
                  <span className="text-base">Присоединиться</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
