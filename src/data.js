// Контент сайта. Картинка задаётся полем image — путь относительно public/, например 'images/goose.webp'.
// Пока image не задан, вместо картинки выводится прямоугольник цвета color.
// cutout: true — работа без фона: выводится без скругления углов.

const PLACEHOLDER_TEXT =
  'Текст-заглушка. Здесь будет описание работы: где и когда она появилась, что вдохновило и о чём она.';

const PALETTE = ['#8b7cf0', '#5b6ee8', '#c77dd9', '#7fb3e6', '#e89ac7', '#6a5acd', '#9fa8f5', '#b48be0'];

const COVER_COLOR = '#454545';

// offset сдвигает палитру, чтобы заглушки после первой работы категории не повторяли её цвет
function placeholderWorks(titles, offset = 0) {
  return titles.map((title, i) => ({ title, text: PLACEHOLDER_TEXT, color: PALETTE[(i + offset) % PALETTE.length] }));
}

function numberedTitles(count = 8) {
  return Array.from({ length: count }, (_, i) => `Работа ${String(i + 1).padStart(2, '0')}`);
}

export const hero = {
  badge: 'Художник Зарина',
  title: 'Привет!',
  text: 'Ты оказался на странице художника. Добро пожаловать в мой красочный мир! Здесь ты увидишь, как я его чувствую',
  photo: { color: '#9a9a9a' },
};

const cityWorks = placeholderWorks(['Курица', 'Скворец', 'Петух', 'Горлица', 'Птенцы', 'Гусь', 'Голубь'], 1);

const homeWorks = placeholderWorks(numberedTitles().slice(1), 2);

export const categories = [
  {
    id: 'city',
    title: 'Городские жители',
    intro:
      'Весна, работа над дизайн-портфолио. Маленькие жители большого города вдохновляют меня на скетчи. Истории о тихой жизни рядом с нами и о нашей схожести, как люди и животные сталкиваются с теми же заботами и адаптируются к быстроменяющемуся миру',
    cover: { color: COVER_COLOR },
    works: [
      {
        title: 'Напарник',
        text: 'Я встретила этого красавчика в Японском саду. Он разгуливал по закрытому вольеру, а в водоёме напротив плавали дикие гуси. Мне стало его жаль',
        color: PALETTE[0],
        refs: [{ color: '#7a7a7a' }, { color: '#a5a5a5' }],
      },
      ...cityWorks,
    ],
  },
  {
    id: 'home',
    title: 'Бытовые мотивы',
    intro: PLACEHOLDER_TEXT,
    cover: { color: COVER_COLOR },
    works: [
      {
        title: 'На кухне',
        text: 'Наш дом. Окружение характеризует темп жизни. Работа на удаленке, многозадачность, быстрые перекусы и жизнь в ожидании перемен. Дом, полный теплоты, надежд и поддержки. Период, в котором нет идеальности и правильности. А получается все так, как получается',
        color: PALETTE[1],
      },
      ...homeWorks,
    ],
  },
  ...['Наше тело', 'Добрые люди', 'Цветы', 'Традишка'].map((title, i) => ({
    id: `category-${i + 3}`,
    title,
    intro: PLACEHOLDER_TEXT,
    cover: { color: COVER_COLOR },
    works: placeholderWorks(numberedTitles()),
  })),
];

export const showcase = [
  {
    title: 'Персональная выставка',
    text: '25-26 октября 2025 года я провела свою первую выставку! Это было словно в сказке! Она случилась золотой осенью в солнечном Ташкенте',
    photo: { color: '#8a8a8a' },
    // Используется в дизайнах «Журнал» и «Галерея»
    meta: { dates: '25–26 октября 2025', place: 'Ташкент', format: 'Первая персональная выставка' },
  },
  {
    title: 'Продуктовый дизайнер',
    text: 'Этот сайт я создала сама, продуктовый дизайн - это моя вторая любовь! Рада, что могу структурировать сложное',
    photo: { color: '#7d7d7d' },
  },
];

export const newWorks = [
  { title: 'Сила внутри', color: '#c77dd9' },
  { title: 'Тёплый вечер', color: '#e8a86a' },
  { title: 'Душа дома', color: '#6a5acd' },
];

export const socials = [
  { title: 'Instagram', url: '#' },
  { title: 'Behance', url: '#' },
  { title: 'YouTube', url: '#' },
];

export const sections = {
  about: { id: 'about', title: 'Обо мне' },
  works: { id: 'works', title: 'Мои работы' },
  contacts: { id: 'contacts', title: 'Связаться со мной' },
};
