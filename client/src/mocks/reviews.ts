import type { Review } from '../types/review';

export const reviews: Review[] = [
  {
    id: '465623e8-eecc-42a2-b2fc-797a299b5239',
    comment: 'The room was spacious and clean. The pool looked nothing like the photos and desky areas were not spacious at all.',
    date: '2023-06-29T21:00:00.4652',
    rating: 4,
    user: {
      name: 'Isaac',
      avatarUrl: 'img/avatar-isaac.jpg',
      isPro: true
    }
  },
  {
    id: '8a2e8ecc-42a2-b2fc-4656-797a299b5239',
    comment: 'The location is perfect! Close to everything, clean apartment, friendly host. Would definitely recommend!',
    date: '2023-07-15T14:30:00.000Z',
    rating: 5,
    user: {
      name: 'Emma',
      avatarUrl: 'img/avatar-emma.jpg',
      isPro: false
    }
  },
  {
    id: 'b2fc-42a2-4656-8ecc-797a299b5239',
    comment: 'Nice place but the walls are quite thin. You can hear neighbors.',
    date: '2023-08-01T09:15:00.000Z',
    rating: 3,
    user: {
      name: 'Michael',
      avatarUrl: 'img/avatar-max.jpg',
      isPro: true
    }
  }
];