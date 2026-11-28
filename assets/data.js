/* Dummy data for the demo. Everything here is made up. */
var NEWS = [
  { tag: { uk: 'Подія', en: 'Event' }, title: { uk: '10-річчя школи «Нова Хвилька»', en: 'Nova Khvylka turns 10' }, text: { uk: 'Як ми святкували перше десятиліття школи разом з учнями, батьками та громадою.', en: 'How we celebrated the school’s first decade with students, parents and the community.' }, img: 'assets/img/celebration.svg', photo: { uk: 'Фото святкування', en: 'Celebration photo' }, tint: '#DCE3F2', date: '2026-10-18' },
  { tag: { uk: 'Шкільне життя', en: 'School life' }, title: { uk: 'Перший дзвоник нового навчального року', en: 'First bell of the new school year' }, text: { uk: 'Урочисте відкриття року та привітання першокласників.', en: 'Opening ceremony and a welcome for our first-graders.' }, img: 'assets/img/first-bell.svg', photo: { uk: 'Фото Першого дзвоника', en: 'First-bell photo' }, tint: '#FCEFC2', date: '2026-09-12' },
  { tag: { uk: 'Випускники', en: 'Graduates' }, title: { uk: 'Випускний бенкет', en: 'Graduation banquet' }, text: { uk: 'Вітаємо випускників одинадцятирічної програми.', en: 'Congratulations to the graduates of our 11-year program.' }, img: 'assets/img/graduates.svg', photo: { uk: 'Фото випускників', en: 'Graduates photo' }, tint: '#E4EFE6', date: '2026-06-07' },
  { tag: { uk: 'Громада', en: 'Community' }, title: { uk: 'Ярмарок на підтримку України', en: 'Fair in support of Ukraine' }, text: { uk: 'Учні та батьки зібрали кошти на допомогу школам в Україні.', en: 'Students and parents raised funds for schools in Ukraine.' }, img: 'assets/img/fair.svg', photo: { uk: 'Фото ярмарку', en: 'Fair photo' }, tint: '#F3E3DC', date: '2026-05-16' },
  { tag: { uk: 'Конкурс', en: 'Contest' }, title: { uk: 'Конкурс читців Шевченка', en: 'Shevchenko recitation contest' }, text: { uk: 'Найкращі читці 3–8 класів представили школу на конкурсі.', en: 'Top readers from grades 3–8 represented the school.' }, img: 'assets/img/contest.svg', photo: { uk: 'Фото конкурсу', en: 'Contest photo' }, tint: '#E5E1F3', date: '2026-03-14' },
  { tag: { uk: 'Шкільне життя', en: 'School life' }, title: { uk: 'Різдвяний концерт', en: 'Christmas concert' }, text: { uk: 'Колядки, вертеп і святковий ярмарок.', en: 'Carols, a nativity play and a holiday fair.' }, img: 'assets/img/concert.svg', photo: { uk: 'Фото концерту', en: 'Concert photo' }, tint: '#DCE3F2', date: '2025-12-20' }
];

var FAMILIES = [
  { family: { uk: 'Коваль', en: 'Koval' }, email: 'koval@example.com', kids: { uk: 'Марія (4), Іван (7)', en: 'Maria (4), Ivan (7)' }, plan: 'full', total: 1900, paid: 1900, last: { uk: '2 лист. · картка', en: 'Nov 2 · card' } },
  { family: { uk: 'Мельник', en: 'Melnyk' }, email: 'melnyk@example.com', kids: { uk: 'Софія (1)', en: 'Sofia (1)' }, plan: 'two', total: 1000, paid: 500, last: { uk: '7 вер. · ACH', en: 'Sep 7 · ACH' } },
  { family: { uk: 'Шевченко', en: 'Shevchenko' }, email: 'shev@example.com', kids: { uk: 'Тарас (9)', en: 'Taras (9)' }, plan: 'monthly', total: 1000, paid: 300, last: { uk: '1 лист. · автоплатіж', en: 'Nov 1 · autopay' } },
  { family: { uk: 'Бондаренко', en: 'Bondarenko' }, email: 'bond@example.com', kids: { uk: 'Оксана (3), Петро (5), Яна (11)', en: 'Oksana (3), Petro (5), Yana (11)' }, plan: 'full', total: 2700, paid: 0, last: { uk: '—', en: '—' }, overdue: true },
  { family: { uk: 'Ткаченко', en: 'Tkachenko' }, email: 'tkach@example.com', kids: { uk: 'Данило (6)', en: 'Danylo (6)' }, plan: 'cash', total: 1000, paid: 1000, last: { uk: '14 вер. · чек', en: 'Sep 14 · check' } },
  { family: { uk: 'Кравець', en: 'Kravets' }, email: 'kravets@example.com', kids: { uk: 'Анна (2), Марко (8)', en: 'Anna (2), Marko (8)' }, plan: 'two', total: 1900, paid: 950, last: { uk: '7 вер. · картка', en: 'Sep 7 · card' } },
  { family: { uk: 'Лисенко', en: 'Lysenko' }, email: 'lysenko@example.com', kids: { uk: 'Роман (10)', en: 'Roman (10)' }, plan: 'monthly', total: 1000, paid: 100, last: { uk: '1 вер. · автоплатіж', en: 'Sep 1 · autopay' }, overdue: true },
  { family: { uk: 'Гнатюк', en: 'Hnatyuk' }, email: 'hnat@example.com', kids: { uk: 'Ірина (5)', en: 'Iryna (5)' }, plan: 'full', total: 1000, paid: 1000, last: { uk: '28 серп. · картка', en: 'Aug 28 · card' } },
  { family: { uk: 'Савчук', en: 'Savchuk' }, email: 'savchuk@example.com', kids: { uk: 'Олег (2)', en: 'Oleh (2)' }, plan: 'cash', total: 1000, paid: 0, last: { uk: '—', en: '—' } },
  { family: { uk: 'Олійник', en: 'Oliinyk' }, email: 'oliinyk@example.com', kids: { uk: 'Дарина (7), Максим (9)', en: 'Daryna (7), Maksym (9)' }, plan: 'monthly', total: 1900, paid: 760, last: { uk: '1 лист. · автоплатіж', en: 'Nov 1 · autopay' } }
];

var PLANS = {
  full: { uk: 'Повний рік', en: 'Full year' },
  two: { uk: '2 внески', en: '2 installments' },
  monthly: { uk: 'Щомісяця', en: 'Monthly' },
  cash: { uk: 'Готівка / чек', en: 'Cash / check' }
};

var STATUS = {
  paid: { uk: 'Сплачено', en: 'Paid' },
  partial: { uk: 'Частково', en: 'Partial' },
  unpaid: { uk: 'Не сплачено', en: 'Unpaid' },
  overdue: { uk: 'Прострочено', en: 'Overdue' }
};

function familyStatus(f) {
  if (f.paid >= f.total) return 'paid';
  if (f.overdue) return 'overdue';
  return f.paid === 0 ? 'unpaid' : 'partial';
}

var REGISTRATIONS = [
  { child: { uk: 'Софія Мельник', en: 'Sofia Melnyk' }, grade: 1, returning: false, family: { uk: 'Мельник', en: 'Melnyk' }, submitted: '2027-05-02', state: 'new' },
  { child: { uk: 'Марія Коваль', en: 'Maria Koval' }, grade: 5, returning: true, family: { uk: 'Коваль', en: 'Koval' }, submitted: '2027-04-28', state: 'approved' },
  { child: { uk: 'Іван Коваль', en: 'Ivan Koval' }, grade: 8, returning: true, family: { uk: 'Коваль', en: 'Koval' }, submitted: '2027-04-28', state: 'approved' },
  { child: { uk: 'Тарас Шевченко', en: 'Taras Shevchenko' }, grade: 10, returning: true, family: { uk: 'Шевченко', en: 'Shevchenko' }, submitted: '2027-04-30', state: 'new' },
  { child: { uk: 'Олег Савчук', en: 'Oleh Savchuk' }, grade: 3, returning: true, family: { uk: 'Савчук', en: 'Savchuk' }, submitted: '2027-05-01', state: 'waitlist' },
  { child: { uk: 'Дарина Олійник', en: 'Daryna Oliinyk' }, grade: 8, returning: true, family: { uk: 'Олійник', en: 'Oliinyk' }, submitted: '2027-05-03', state: 'new' }
];

var ROLES = ['Super admin', 'Director', 'Registrar', 'Treasurer', 'Teacher', 'Editor', 'Parent'];
var ROLE_NAMES = {
  'Super admin': { uk: 'Суперадмін', en: 'Super admin' }, Director: { uk: 'Директор', en: 'Director' }, Registrar: { uk: 'Реєстратор', en: 'Registrar' },
  Treasurer: { uk: 'Скарбник', en: 'Treasurer' }, Teacher: { uk: 'Вчитель', en: 'Teacher' }, Editor: { uk: 'Редактор', en: 'Editor' }, Parent: { uk: 'Батьки', en: 'Parent' }
};
var PERMS = [
  [{ uk: 'Публікація новин, фото, сторінок', en: 'Publish news, photos, pages' }, 'Y', 'Y', 'N', 'N', 'N', 'Y', 'N'],
  [{ uk: 'Перегляд реєстрацій', en: 'View registrations' }, 'Y', 'Y', 'Y', 'Y', 'O', 'N', 'O'],
  [{ uk: 'Затвердження учнів, розподіл по класах', en: 'Approve students, place in classes' }, 'Y', 'Y', 'Y', 'N', 'N', 'N', 'N'],
  [{ uk: 'Перегляд оплат і балансів', en: 'View payments and balances' }, 'Y', 'Y', 'N', 'Y', 'N', 'N', 'O'],
  [{ uk: 'Облік готівки й чеків, повернення', en: 'Record cash/check, refunds' }, 'Y', 'N', 'N', 'Y', 'N', 'N', 'N'],
  [{ uk: 'Фінансові звіти', en: 'Financial reports' }, 'Y', 'Y', 'N', 'Y', 'N', 'N', 'N'],
  [{ uk: 'Список класу й відвідуваність', en: 'Class roster and attendance' }, 'Y', 'Y', 'Y', 'N', 'O', 'N', 'N'],
  [{ uk: 'Домашні завдання й розклад', en: 'Homework and schedule' }, 'Y', 'Y', 'N', 'N', 'O', 'Y', 'N'],
  [{ uk: 'Керування користувачами й ролями', en: 'Manage users and roles' }, 'Y', 'N', 'N', 'N', 'N', 'N', 'N'],
  [{ uk: 'Журнал змін', en: 'Audit log' }, 'Y', 'Y', 'N', 'Y', 'N', 'N', 'N']
];

var SCHOOLS = [
  { name: 'Нова Хвилька', city: 'Brooklyn, NY', region: 'ne', students: 600, trend: 4, reg: 71, plan: 'Pro' },
  { name: { uk: 'Школа «Світанок»', en: 'Svitanok School' }, city: 'Jersey City, NJ', region: 'ne', students: 210, trend: 2, reg: 64, plan: 'Plus' },
  { name: { uk: 'Школа «Дніпро»', en: 'Dnipro School' }, city: 'Chicago, IL', region: 'mw', students: 180, trend: -3, reg: 58, plan: 'Start' },
  { name: { uk: 'Школа «Калина»', en: 'Kalyna School' }, city: 'Philadelphia, PA', region: 'ne', students: 140, trend: 6, reg: 66, plan: 'Plus' },
  { name: { uk: 'Школа «Карпати»', en: 'Karpaty School' }, city: 'Cleveland, OH', region: 'mw', students: 95, trend: 0, reg: 49, plan: 'Start' },
  { name: { uk: 'Школа «Веселка»', en: 'Veselka School' }, city: 'Detroit, MI', region: 'mw', students: 80, trend: -5, reg: 40, plan: 'Start' },
  { name: { uk: 'Школа «Сокіл»', en: 'Sokil School' }, city: 'Hartford, CT', region: 'ne', students: 60, trend: 1, reg: 55, plan: 'Start' }
];
