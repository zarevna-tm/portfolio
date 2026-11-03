# portfolio

Сайт-портфолио художника Зарины. React + Vite, выкладка на GitHub Pages: https://zarevna-tm.github.io/portfolio/

## Запуск

```sh
npm install
npm run dev      # http://localhost:5173/portfolio/
npm run build    # сборка в dist/
```

## Контент

Тексты, ссылки и картинки задаются в `src/data.js`. Картинки кладутся в `public/images/`, в данных указывается путь
относительно `public/`: `image: 'images/goose.webp'`. Пока `image` не задан, выводится прямоугольник цвета `color`.

Чёрно-белые превью и переход в цвет при наведении делаются CSS-фильтром: отдельные ч/б версии не нужны.

## Экран «Домой»

С экрана «Домой» (iOS: «Поделиться» → «На экран Домой») сайт открывается без интерфейса браузера. Подпись под
иконкой — `short_name` в `public/manifest.webmanifest` и `apple-mobile-web-app-title` в `index.html`. Иконки —
`public/favicon-32.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` (180×180).

## Выкладка

Workflow `.github/workflows/deploy.yml` собирает и выкладывает сайт при пуше в `main`. Перед первым запуском владелец
репозитория выбирает Settings → Pages → Source: «GitHub Actions».
