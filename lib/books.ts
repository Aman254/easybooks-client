export type CoverTone = 'primary' | 'accent' | 'ink' | 'paper'

export type BookCondition = 'New' | 'Like new' | 'Very good' | 'Good'

export type Book = {
  id: string
  title: string
  author: string
  price: number
  condition: BookCondition
  tone: CoverTone
  coverImage?: string
}

export const featuredBooks: Book[] = [
  {
    id: 'the-overstory',
    title: 'The Overstory',
    author: 'Richard Powers',
    price: 799,
    condition: 'New',
    tone: 'primary',
    coverImage: '/covers/the-overstory.png',
  },
  {
    id: 'piranesi',
    title: 'Piranesi',
    author: 'Susanna Clarke',
    price: 449,
    condition: 'Like new',
    tone: 'paper',
    coverImage: '/covers/piranesi.png',
  },
  {
    id: 'braiding-sweetgrass',
    title: 'Braiding Sweetgrass',
    author: 'Robin Wall Kimmerer',
    price: 899,
    condition: 'New',
    tone: 'accent',
    coverImage: '/covers/braiding-sweetgrass.png',
  },
  {
    id: 'the-design-of-everyday-things',
    title: 'The Design of Everyday Things',
    author: 'Don Norman',
    price: 649,
    condition: 'Very good',
    tone: 'ink',
    coverImage: '/covers/the-design-of-everyday-things.png',
  },
  {
    id: 'pachinko',
    title: 'Pachinko',
    author: 'Min Jin Lee',
    price: 599,
    condition: 'Good',
    tone: 'paper',
    coverImage: '/covers/pachinko.png',
  },
  {
    id: 'thinking-fast-and-slow',
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    price: 449,
    condition: 'Very good',
    tone: 'primary',
    coverImage: '/covers/thinking-fast-and-slow.png',
  },
  {
    id: 'a-pattern-language',
    title: 'A Pattern Language',
    author: 'Christopher Alexander',
    price: 1499,
    condition: 'Good',
    tone: 'accent',
    coverImage: '/covers/a-pattern-language.png',
  },
  {
    id: 'the-remains-of-the-day',
    title: 'The Remains of the Day',
    author: 'Kazuo Ishiguro',
    price: 399,
    condition: 'Like new',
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

export function formatCondition(condition: BookCondition) {
  return condition === 'New' ? 'New' : `Used, ${condition.toLowerCase()}`
}
