# ВоротаТМ — новый сайт

![Главный экран](docs/screenshots/01-hero.jpg)

Редизайн сайта производителя откатных ворот. Интерактивная презентация конструкций, подбор профиля и цвета, портфолио объектов и формы заявок.

[Конфигуратор](docs/screenshots/02-configurator.jpg) · [Портфолио](docs/screenshots/03-portfolio.jpg) · [Описание для портфолио](docs/portfolio.md)

Редизайн vorotatm.ru: React 19 + Vite + Tailwind CSS 4, shadcn/ui (Base UI), Magic UI (Marquee, Border Beam), Motion.

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # сборка в dist/
npm run preview
```

## Заявки

Все формы (квиз, прайс, комплекс, быстрый расчёт) отправляются через `src/lib/lead.ts`.

- Если задан `VITE_LEAD_ENDPOINT` (см. `.env.example`), заявка уходит JSON-запросом на этот адрес (CRM, бот, вебхук).
- Без него открывается WhatsApp компании с готовым текстом заявки.

## Контент

Тексты, контакты, портфолио и справочники (профили, RAL) — в `src/data.ts`. Медиа бренда — в `public/media`.
