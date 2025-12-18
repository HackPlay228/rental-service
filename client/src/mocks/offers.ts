import type { FullOffer } from '../types/offer';

export const offers: FullOffer[] = [
  {
    id: '1',
    title: 'Beautiful & luxurious apartment at great location',
    description: 'A quiet cozy and picturesque that hides behind a a river by the unique lightness of Amsterdam.',
    type: 'apartment',
    price: 120,
    previewImage: '/img/apartment-01.jpg', // ← ДОБАВЬТЕ ЭТО
    city: {
      name: 'Amsterdam',
      location: {
        latitude: 52.37454,
        longitude: 4.897976,
        zoom: 13
      }
    },
    location: {
      latitude: 52.3909553943508,
      longitude: 4.85309666406198,
      zoom: 16
    },
    isFavorite: true,
    isPremium: true,
    rating: 4.8,
    bedrooms: 3,
    goods: ['Wi-Fi', 'Washing machine', 'Towels', 'Heating', 'Coffee machine', 'Baby seat', 'Kitchen', 'Dishwasher', 'Cabel TV', 'Fridge'],
    host: {
      name: 'Oliver',
      avatarUrl: '/img/avatar-angelina.jpg',
      isPro: true
    },
    images: [
      '/img/apartment-01.jpg',
      '/img/apartment-02.jpg',
      '/img/apartment-03.jpg'
    ],
    maxAdults: 4
  },
  {
    id: '2',
    title: 'Wood and stone place',
    description: 'A new spacious villa, one floor. All commodities, jacuzzi and beautiful scenery. Ideal for families',
    type: 'house',
    price: 180,
    previewImage: '/img/room.jpg', // ← ДОБАВЬТЕ ЭТО
    city: {
      name: 'Amsterdam',
      location: {
        latitude: 52.37454,
        longitude: 4.897976,
        zoom: 13
      }
    },
    location: {
      latitude: 52.3609553943508,
      longitude: 4.85309666406198,
      zoom: 16
    },
    isFavorite: false,
    isPremium: false,
    rating: 4.5,
    bedrooms: 4,
    goods: ['Wi-Fi', 'Heating', 'Kitchen', 'Fridge', 'Washing machine', 'Coffee machine', 'Dishwasher', 'Towels', 'Baby seat', 'Cabel TV'],
    host: {
      name: 'Angelina',
      avatarUrl: '/img/avatar-angelina.jpg',
      isPro: true
    },
    images: [
      '/img/room.jpg',
      '/img/apartment-02.jpg',
      '/img/apartment-03.jpg'
    ],
    maxAdults: 6
  },
  {
    id: '3',
    title: 'Canal View Prinsengracht',
    description: 'Relax, rejuvenate and unplug in this ultimate rustic getaway experience in the country.',
    type: 'apartment',
    price: 132,
    previewImage: '/img/apartment-02.jpg', // ← ДОБАВЬТЕ ЭТО
    city: {
      name: 'Amsterdam',
      location: {
        latitude: 52.37454,
        longitude: 4.897976,
        zoom: 13
      }
    },
    location: {
      latitude: 52.3909553943508,
      longitude: 4.929309666406198,
      zoom: 16
    },
    isFavorite: false,
    isPremium: false,
    rating: 4.2,
    bedrooms: 2,
    goods: ['Wi-Fi', 'Heating', 'Kitchen', 'Fridge', 'Washing machine'],
    host: {
      name: 'Max',
      avatarUrl: '/img/avatar-max.jpg',
      isPro: false
    },
    images: [
      '/img/apartment-02.jpg',
      '/img/apartment-01.jpg'
    ],
    maxAdults: 3
  },
  {
    id: '4',
    title: 'Nice, cozy, warm big bed apartment',
    description: 'Discover daily local life in city center, friendly neighborhood, clandestine casino, karaoke, old-style artisans, art gallery and artist studio.',
    type: 'apartment',
    price: 180,
    previewImage: '/img/apartment-03.jpg', // ← ДОБАВЬТЕ ЭТО
    city: {
      name: 'Amsterdam',
      location: {
        latitude: 52.37454,
        longitude: 4.897976,
        zoom: 13
      }
    },
    location: {
      latitude: 52.3809553943508,
      longitude: 4.939309666406198,
      zoom: 16
    },
    isFavorite: true,
    isPremium: true,
    rating: 4.7,
    bedrooms: 3,
    goods: ['Wi-Fi', 'Heating', 'Kitchen', 'Fridge', 'Washing machine', 'Coffee machine', 'Dishwasher', 'Towels'],
    host: {
      name: 'Angelina',
      avatarUrl: '/img/avatar-angelina.jpg',
      isPro: true
    },
    images: [
      '/img/apartment-03.jpg',
      '/img/apartment-01.jpg'
    ],
    maxAdults: 4
  }
];