export const ADMIN_PASSWORD_DEFAULT = 'admin2024';

export const initialServices = [
  { id: '1', name: 'Компьютерная диагностика', price: 'от 500 ₽', description: 'Полная диагностика электронных систем автомобиля. Считывание ошибок, анализ работы двигателя и датчиков.', icon: 'monitor', category: 'Диагностика', featured: true },
  { id: '2', name: 'Замена масла и фильтров', price: 'от 700 ₽', description: 'Замена моторного масла и масляного фильтра. Работаем с маслами всех ведущих производителей.', icon: 'droplets', category: 'Обслуживание', featured: true },
  { id: '3', name: 'Ремонт ходовой части', price: 'от 1 500 ₽', description: 'Замена амортизаторов, пружин, рычагов, шаровых опор, сайлентблоков и других элементов подвески.', icon: 'settings-2', category: 'Ходовая', featured: true },
  { id: '4', name: 'Шиномонтаж', price: 'от 300 ₽/шт', description: 'Сезонная смена шин, балансировка колёс, ремонт проколов. Также предлагаем хранение шин.', icon: 'circle-dot', category: 'Шины', featured: true },
  { id: '5', name: 'Развал-схождение', price: '1 500 ₽', description: 'Точная регулировка углов установки колёс. Снижает износ шин и улучшает управляемость.', icon: 'git-merge', category: 'Ходовая', featured: true },
  { id: '6', name: 'Тормозная система', price: 'от 1 000 ₽', description: 'Замена тормозных колодок, дисков и барабанов. Прокачка тормозной системы.', icon: 'disc-3', category: 'Тормоза', featured: true },
  { id: '7', name: 'Ремонт двигателя', price: 'по запросу', description: 'Капитальный ремонт двигателя, замена прокладок ГБЦ, клапанов, колец.', icon: 'zap', category: 'Двигатель', featured: false },
  { id: '8', name: 'Ремонт электрики', price: 'от 500 ₽', description: 'Поиск и устранение неисправностей электрооборудования. Ремонт стартера, генератора.', icon: 'plug', category: 'Электрика', featured: false },
  { id: '9', name: 'Замена ремня ГРМ', price: 'от 2 500 ₽', description: 'Замена ремня или цепи ГРМ в комплекте с роликами и помпой. Официальные запчасти.', icon: 'repeat-2', category: 'Двигатель', featured: false },
  { id: '10', name: 'Кузовной ремонт', price: 'по запросу', description: 'Устранение вмятин, сколов и царапин. Покраска отдельных элементов и всего кузова.', icon: 'paintbrush', category: 'Кузов', featured: false },
  { id: '11', name: 'Антикоррозийная обработка', price: 'от 3 000 ₽', description: 'Обработка кузова и колёсных арок специальными составами для защиты от коррозии.', icon: 'shield', category: 'Кузов', featured: false },
  { id: '12', name: 'Замена охлаждающей жидкости', price: '800 ₽', description: 'Полная замена антифриза с промывкой системы охлаждения.', icon: 'thermometer', category: 'Обслуживание', featured: false },
];

export const initialGallery = [
  { id: '1', url: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80', alt: 'Диагностика двигателя', category: 'Диагностика' },
  { id: '2', url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80', alt: 'Премиальный автомобиль', category: 'Общее' },
  { id: '3', url: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80', alt: 'Автомобиль ночью', category: 'Общее' },
  { id: '4', url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80', alt: 'Ремонтная зона', category: 'Ремонт' },
  { id: '5', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80', alt: 'Шиномонтаж', category: 'Шины' },
  { id: '6', url: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80', alt: 'Автомобиль в сервисе', category: 'Ремонт' },
  { id: '7', url: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&q=80', alt: 'Двигатель автомобиля', category: 'Двигатель' },
  { id: '8', url: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&q=80', alt: 'Ходовая часть', category: 'Ремонт' },
];

export const initialContacts = {
  phone: '+7 (4822) 60-01-55',
  phone2: '+7 (910) 123-45-67',
  address: 'г. Тверь, ул. Можайского, д. 3',
  weekdays: 'Пн–Пт: 9:00–19:00',
  saturday: 'Сб: 9:00–17:00',
  sunday: 'Вс: Выходной',
  email: 'automir.tver@mail.ru',
  vk: 'https://vk.com/automir_tver',
  mapSrc: 'https://yandex.ru/map-widget/v1/?ll=34.578007%2C57.555564&z=16&pt=34.578007%2C57.555564%2Cpm2rdm',
};

export const initialCompany = {
  name: 'Автомир',
  slogan: 'Ваш надёжный автосервис в Твери',
  description: 'Профессиональный автосервис «Автомир» работает в Твери с 2009 года. За это время мы отремонтировали тысячи автомобилей всех марок и заслужили доверие клиентов честными ценами и высоким качеством работы.',
  experience: '15',
  clients: '5 000+',
  repaired: '15 000+',
  brands: '50+',
};
