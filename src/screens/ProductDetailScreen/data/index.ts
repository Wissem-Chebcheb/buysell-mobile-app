import colors from '@config/colors'

export const comments = [
  {
    id: 1,
    name: 'Ismail Ayouaz',
    message:
      'Mobile Store est un super boutique très fiable, j’ai acheté un iPhone 15 Pro neuf.',
    date: 'Il y’a 2 jours',
    rating: 5,
  },
  {
    id: 2,
    name: 'Abdelkrim',
    message: 'Le boutique a annulé ma commande 😡',
    date: '5 Janvier 2024',
    rating: 1,
    reply: true,
  },
  {
    id: 3,
    name: 'Islam',
    message: 'Bon service.',
    date: 'Il y’a 3 mois',
    rating: 3.5,
  },
]

export const info_data = [
  { key: '1', title: 'Note du boutique', value: '4.7', rating: true },
  { key: '2', title: 'Nombre de produits', value: '175' },
  { key: '3', title: 'Produits vendus', value: '175' },
]

export const reviewData = [
  { id: 1, progress: 0.8, rating: 5, total: 102, color: colors.primary },
  { id: 2, progress: 0.3, rating: 4, total: 53, color: colors.goodGreen },
  { id: 3, progress: 0.2, rating: 3, total: 28, color: '#F4A91F' },
  { id: 4, progress: 0, rating: 2, total: 0, color: colors.black },
  { id: 5, progress: 0.1, rating: 1, total: 2, color: colors.notificationColor },
]

export const reviewColors = [
  { id: 1, color: colors.primary },
  { id: 2, color: colors.goodGreen },
  { id: 3, color: '#F4A91F' },
  { id: 4, color: colors.black },
  { id: 5, color: colors.notificationColor },
]
