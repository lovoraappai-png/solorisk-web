export const CATEGORIES = [
  {
    name: 'Website',
    description: 'Full-stack and frontend templates for modern web apps.',
    subcategories: ['All', 'Frontend Only', 'Backend Only'],
  },
  {
    name: 'Mobile Apps',
    description: 'Cross-platform mobile kits for iOS and Android.',
  },
  {
    name: 'Extensions',
    description: 'Browser add-ons and productivity tools.',
  },
  {
    name: 'AI Agents',
    description: 'Smart automation and natural language bots.',
  },
]

// Product type used throughout the app
export interface Product {
  id: string
  title: string
  description: string
  price: number
  category: string
  subcategory?: string | null
  tags: string[]
  features: string[]
  r2_key: string
  cover_r2_key?: string | null
  status: 'active' | 'inactive'
  is_new: boolean
  is_sale: boolean
  discount: number
  popularity: number
  created_at: string
}
