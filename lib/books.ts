export type CoverTone = 'primary' | 'accent' | 'ink' | 'paper'

export type BookGenre =
  | 'Fiction'
  | 'Literary Fiction'
  | 'Fantasy'
  | 'Mystery'
  | 'Adventure'
  | 'Romance'
  | 'Historical Fiction'
  | 'Science Fiction'
  | 'Non-Fiction'
  | 'Psychology'
  | 'Philosophy'
  | 'Self Development'
  | 'Science'
  | 'Nature'
  | 'Design'
  | 'Architecture'
  | 'Biography'
  | 'Manga'
  | 'Comics'
  | 'Business'

export type Book = {
  id: string
  title: string
  author: string
  description: string
  genres: BookGenre[]
  themes: string[]
  moods: string[]
  publishedYear: number
  language: string
  price: number
  hasSample: boolean
  tone: CoverTone
  coverImage?: string
}

export const featuredBooks: Book[] = [
  {
    id: 'the-overstory',
    title: 'The Overstory',
    author: 'Richard Powers',
    description:
      'An extraordinary story of interconnected lives, ancient trees and humanity’s relationship with the natural world.',
    genres: ['Literary Fiction', 'Nature'],
    themes: ['Environment', 'Human Connection', 'Conservation'],
    moods: ['Thought-provoking', 'Reflective', 'Emotional'],
    publishedYear: 2018,
    language: 'English',
    price: 799,
    hasSample: false,
    tone: 'primary',
    coverImage: '/covers/the-overstory.png',
  },
  {
    id: 'piranesi',
    title: 'Piranesi',
    author: 'Susanna Clarke',
    description:
      'A mysterious world of endless halls, towering statues and hidden secrets, where one man begins to question everything he knows.',
    genres: ['Fantasy', 'Mystery'],
    themes: ['Identity', 'Isolation', 'Discovery'],
    moods: ['Mysterious', 'Dreamlike', 'Atmospheric'],
    publishedYear: 2020,
    language: 'English',
    price: 449,
    hasSample: false,
    tone: 'paper',
    coverImage: '/covers/piranesi.png',
  },
  {
    id: 'braiding-sweetgrass',
    title: 'Braiding Sweetgrass',
    author: 'Robin Wall Kimmerer',
    description:
      'A beautiful exploration of Indigenous wisdom, scientific knowledge and the lessons we can learn from the living world.',
    genres: ['Non-Fiction', 'Nature', 'Science'],
    themes: ['Gratitude', 'Ecology', 'Indigenous Wisdom'],
    moods: ['Calming', 'Inspirational', 'Reflective'],
    publishedYear: 2013,
    language: 'English',
    price: 899,
    hasSample: false,
    tone: 'accent',
    coverImage: '/covers/braiding-sweetgrass.png',
  },
  {
    id: 'the-design-of-everyday-things',
    title: 'The Design of Everyday Things',
    author: 'Don Norman',
    description:
      'Discover the psychology behind everyday objects and understand what makes products intuitive, useful and enjoyable.',
    genres: ['Design', 'Psychology', 'Non-Fiction'],
    themes: ['Human Behavior', 'Usability', 'Creativity'],
    moods: ['Educational', 'Practical', 'Curious'],
    publishedYear: 1988,
    language: 'English',
    price: 649,
    hasSample: false,
    tone: 'ink',
    coverImage: '/covers/the-design-of-everyday-things.png',
  },
  {
    id: 'pachinko',
    title: 'Pachinko',
    author: 'Min Jin Lee',
    description:
      'An unforgettable multigenerational story of a Korean family navigating love, sacrifice, identity and belonging in Japan.',
    genres: ['Historical Fiction', 'Literary Fiction'],
    themes: ['Family', 'Identity', 'Migration', 'Resilience'],
    moods: ['Emotional', 'Moving', 'Reflective'],
    publishedYear: 2017,
    language: 'English',
    price: 599,
    hasSample: false,
    tone: 'paper',
    coverImage: '/covers/pachinko.png',
  },
  {
    id: 'thinking-fast-and-slow',
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    description:
      'Explore the two systems that shape how we think, make decisions and understand the world around us.',
    genres: ['Psychology', 'Science', 'Non-Fiction'],
    themes: ['Decision Making', 'Cognitive Bias', 'Human Behavior'],
    moods: ['Intellectual', 'Educational', 'Thought-provoking'],
    publishedYear: 2011,
    language: 'English',
    price: 449,
    hasSample: false,
    tone: 'primary',
    coverImage: '/covers/thinking-fast-and-slow.png',
  },
  {
    id: 'a-pattern-language',
    title: 'A Pattern Language',
    author: 'Christopher Alexander, Sara Ishikawa, Murray Silverstein and others',
    description:
      'A fascinating collection of design patterns that explores how buildings, neighborhoods and spaces can improve everyday life.',
    genres: ['Architecture', 'Design', 'Non-Fiction'],
    themes: ['Urban Living', 'Creativity', 'Human-centered Design'],
    moods: ['Inspirational', 'Educational', 'Practical'],
    publishedYear: 1977,
    language: 'English',
    price: 1499,
    hasSample: false,
    tone: 'accent',
    coverImage: '/covers/a-pattern-language.png',
  },
  {
    id: 'the-remains-of-the-day',
    title: 'The Remains of the Day',
    author: 'Kazuo Ishiguro',
    description:
      'A quietly powerful journey through memory, duty, missed opportunities and the meaning of a life well lived.',
    genres: ['Literary Fiction', 'Historical Fiction'],
    themes: ['Memory', 'Duty', 'Regret', 'Love'],
    moods: ['Melancholic', 'Reflective', 'Emotional'],
    publishedYear: 1989,
    language: 'English',
    price: 399,
    hasSample: false,
    tone: 'ink',
    coverImage: '/covers/the-remains-of-the-day.png',
  },
]

const rupeeFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export function formatPrice(amount: number) {
  return rupeeFormatter.format(amount)
}