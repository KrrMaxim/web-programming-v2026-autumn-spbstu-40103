export const initialBooks = [
  {
    id: 1,
    title: 'Мастер и Маргарита',
    description: 'Роман Михаила Булгакова о визите дьявола в Москву 1930-х.',
    price: 650,
    cover: '/master.jpg',
    ratingSum: 46,
    ratingCount: 10,
  },
  {
    id: 2,
    title: 'Преступление и наказание',
    description: 'Психологический роман Ф. М. Достоевского.',
    price: 580,
    cover: '/crime.jpg',
    ratingSum: 43,
    ratingCount: 10,
  },
  {
    id: 3,
    title: '1984',
    description: 'Антиутопия Джорджа Оруэлла о тоталитарном обществе.',
    price: 520,
    cover: '/1984.jpg',
    ratingSum: 38,
    ratingCount: 9,
  },
];

export function getRating(book) {
  return book.ratingCount === 0 ? 0 : book.ratingSum / book.ratingCount;
}
