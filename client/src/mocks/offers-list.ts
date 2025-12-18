import type { OffersList } from '../types/offer';

export const offersList: OffersList[] = [
  // Amsterdam offers
  {
    id: '1',
    title: 'Beautiful & luxurious apartment at great location',
    type: 'apartment',
    price: 120,
    previewImage: '/img/apartment-01.jpg', // ← Добавьте / в начале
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
    rating: 4.8
  },
  {
    id: '2',
    title: 'Wood and stone place',
    type: 'house',
    price: 180,
    previewImage: '/img/room.jpg', // ← Добавьте / в начале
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
    rating: 4.5
  },
  {
    id: '3',
    title: 'Canal View Prinsengracht',
    type: 'apartment',
    price: 132,
    previewImage: '/img/apartment-02.jpg', // ← Добавьте / в начале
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
    rating: 4.2
  },
  {
    id: '4',
    title: 'Nice, cozy, warm big bed apartment',
    type: 'apartment',
    price: 180,
    previewImage: '/img/apartment-03.jpg', // ← Добавьте / в начале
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
    rating: 4.7
  },
  // Paris offers
  {
    id: '5',
    title: 'Charming Parisian Studio',
    type: 'apartment',
    price: 95,
    previewImage: '/img/apartment-01.jpg',
    city: {
      name: 'Paris',
      location: {
        latitude: 48.8566,
        longitude: 2.3522,
        zoom: 13
      }
    },
    location: {
      latitude: 48.860955,
      longitude: 2.3522,
      zoom: 16
    },
    isFavorite: false,
    isPremium: false,
    rating: 4.3
  },
  {
    id: '6',
    title: 'Luxury Paris Apartment with Eiffel View',
    type: 'apartment',
    price: 250,
    previewImage: '/img/apartment-02.jpg',
    city: {
      name: 'Paris',
      location: {
        latitude: 48.8566,
        longitude: 2.3522,
        zoom: 13
      }
    },
    location: {
      latitude: 48.858844,
      longitude: 2.294351,
      zoom: 16
    },
    isFavorite: true,
    isPremium: true,
    rating: 4.9
  },
  // Cologne offers
  {
    id: '7',
    title: 'Modern Cologne Apartment',
    type: 'apartment',
    price: 85,
    previewImage: '/img/apartment-03.jpg',
    city: {
      name: 'Cologne',
      location: {
        latitude: 50.9375,
        longitude: 6.9603,
        zoom: 13
      }
    },
    location: {
      latitude: 50.9380,
      longitude: 6.9568,
      zoom: 16
    },
    isFavorite: false,
    isPremium: false,
    rating: 4.1
  },
  {
    id: '8',
    title: 'Cologne Cathedral View',
    type: 'house',
    price: 120,
    previewImage: '/img/room.jpg',
    city: {
      name: 'Cologne',
      location: {
        latitude: 50.9375,
        longitude: 6.9603,
        zoom: 13
      }
    },
    location: {
      latitude: 50.9414,
      longitude: 6.9583,
      zoom: 16
    },
    isFavorite: true,
    isPremium: true,
    rating: 4.6
  },
  // Brussels offers
  {
    id: '9',
    title: 'Brussels City Center Apartment',
    type: 'apartment',
    price: 110,
    previewImage: '/img/apartment-01.jpg',
    city: {
      name: 'Brussels',
      location: {
        latitude: 50.8503,
        longitude: 4.3517,
        zoom: 13
      }
    },
    location: {
      latitude: 50.8500,
      longitude: 4.3500,
      zoom: 16
    },
    isFavorite: false,
    isPremium: false,
    rating: 4.4
  },
  // Hamburg offers
  {
    id: '10',
    title: 'Hamburg Port View',
    type: 'house',
    price: 140,
    previewImage: '/img/apartment-02.jpg',
    city: {
      name: 'Hamburg',
      location: {
        latitude: 53.5511,
        longitude: 9.9937,
        zoom: 13
      }
    },
    location: {
      latitude: 53.5488,
      longitude: 9.9872,
      zoom: 16
    },
    isFavorite: true,
    isPremium: true,
    rating: 4.7
  },
  // Dusseldorf offers
  {
    id: '11',
    title: 'Dusseldorf Riverside',
    type: 'apartment',
    price: 100,
    previewImage: '/img/apartment-03.jpg',
    city: {
      name: 'Dusseldorf',
      location: {
        latitude: 51.2277,
        longitude: 6.7735,
        zoom: 13
      }
    },
    location: {
      latitude: 51.2254,
      longitude: 6.7763,
      zoom: 16
    },
    isFavorite: false,
    isPremium: false,
    rating: 4.2
  }
];