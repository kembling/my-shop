import {
  Apple,
  Beef,
  Fish,
  Milk,
  Croissant,
  Soup,
  Wheat,
  Snowflake,
  CupSoda,
  Cookie,
  Coffee,
  Baby,
  SprayCan,
  Sparkles,
} from 'lucide-react'

import fruitsVegetables from '../assets/fruits_vegetables.png'
import meatSeafood from '../assets/meat_seafood.png'
import dairyEggs from '../assets/dairy_eggs.png'
import bakery from '../assets/bakery.png'
import pantry from '../assets/pantry_staples.png'
import frozen from '../assets/frozen_foods.png'
import drinks from '../assets/drinks.png'
import snacks from '../assets/snacks.png'
import babyCare from '../assets/baby_care.png'
import personalCare from '../assets/personal_care.png'

/**
 * The single source of truth for the store's aisles.
 * The header, mega menu, mobile menu, footer, homepage and category pages
 * all read from this list, so adding an aisle here adds it everywhere.
 *
 * `tint` is the soft background colour used behind the product cut-out.
 * `image` is null where we don't have a local cut-out yet; components fall
 * back to the icon on a tinted tile. `bannerCollage` makes the aisle page
 * banner use product photos instead (the meat cut-out also shows dairy).
 */
export const categories = [
  {
    slug: 'fruits-vegetables',
    name: 'Fruits & Vegetables',
    short: 'Fruit & Veg',
    description: 'Farm-fresh produce picked at its peak, from Limpopo avos to Ceres apples.',
    icon: Apple,
    tint: '#e8f3d6',
    image: fruitsVegetables,
    subcategories: ['Fresh Fruit', 'Fresh Vegetables', 'Salads & Herbs'],
  },
  {
    slug: 'meat-poultry',
    name: 'Meat & Poultry',
    short: 'Meat',
    description: 'Free-range chicken, grass-fed beef and braai-ready cuts from trusted farms.',
    icon: Beef,
    tint: '#f8e1dc',
    image: meatSeafood,
    bannerCollage: true,
    subcategories: ['Beef', 'Chicken', 'Lamb', 'Pork', 'Braai & Boerewors'],
  },
  {
    slug: 'fish-seafood',
    name: 'Fish & Seafood',
    short: 'Seafood',
    description: 'Sustainably caught hake, salmon and prawns, cleaned and ready to cook.',
    icon: Fish,
    tint: '#dcecf3',
    image: null,
    subcategories: ['Fresh Fish', 'Prawns & Shellfish'],
  },
  {
    slug: 'dairy-eggs',
    name: 'Dairy & Eggs',
    short: 'Dairy',
    description: 'Fresh milk, cheese, yoghurt and free-range eggs delivered chilled.',
    icon: Milk,
    tint: '#f3efe2',
    image: dairyEggs,
    subcategories: ['Milk', 'Cheese', 'Yoghurt', 'Butter & Cream', 'Eggs'],
  },
  {
    slug: 'bakery',
    name: 'Bakery',
    short: 'Bakery',
    description: 'Baked every morning: sourdough, rolls, croissants and celebration cakes.',
    icon: Croissant,
    tint: '#f6e6cf',
    image: bakery,
    subcategories: ['Bread', 'Pastries', 'Cakes & Muffins'],
  },
  {
    slug: 'pantry',
    name: 'Pantry & Dry Goods',
    short: 'Pantry',
    description: 'Cupboard staples, from sauces and spices to tinned goods and baking.',
    icon: Soup,
    tint: '#f3e3cb',
    image: pantry,
    subcategories: ['Sauces & Condiments', 'Tinned Food', 'Baking'],
  },
  {
    slug: 'rice-pasta-grains',
    name: 'Rice, Pasta & Grains',
    short: 'Rice & Pasta',
    description: 'Basmati, spaghetti, maize meal and ancient grains for every kind of meal.',
    icon: Wheat,
    tint: '#f4ecd2',
    image: '/images/products/basmati-rice.png',
    subcategories: ['Rice', 'Pasta', 'Grains & Pulses'],
  },
  {
    slug: 'frozen',
    name: 'Frozen Foods',
    short: 'Frozen',
    description: 'Frozen veg, ready meals, chips and ice cream, kept cold all the way to your door.',
    icon: Snowflake,
    tint: '#e1ebf6',
    image: frozen,
    subcategories: ['Frozen Vegetables', 'Ready Meals', 'Chips & Sides', 'Ice Cream'],
  },
  {
    slug: 'beverages',
    name: 'Drinks & Beverages',
    short: 'Drinks',
    description: 'Juices, rooibos, coffee, sparkling water and cold drinks for every occasion.',
    icon: CupSoda,
    tint: '#fbe6d4',
    image: drinks,
    subcategories: ['Juice', 'Cold Drinks', 'Water', 'Tea & Coffee'],
  },
  {
    slug: 'snacks',
    name: 'Snacks & Sweets',
    short: 'Snacks',
    description: 'Chips, biltong, chocolate and rusks for lunchboxes and movie nights.',
    icon: Cookie,
    tint: '#fbe2e2',
    image: snacks,
    subcategories: ['Chips', 'Chocolate', 'Biscuits & Rusks', 'Biltong & Nuts'],
  },
  {
    slug: 'breakfast',
    name: 'Breakfast & Cereals',
    short: 'Breakfast',
    description: 'Oats, muesli, cereals and spreads for a proper start to the day.',
    icon: Coffee,
    tint: '#f5ead9',
    image: null,
    subcategories: ['Cereals', 'Oats & Porridge', 'Spreads'],
  },
  {
    slug: 'baby',
    name: 'Baby Products',
    short: 'Baby',
    description: 'Gentle bath care, soft cotton basics and sleep essentials for your little one.',
    icon: Baby,
    tint: '#e6eefa',
    image: babyCare,
    subcategories: ['Bath & Care', 'Clothing', 'Sleep & Swaddles'],
  },
  {
    slug: 'household',
    name: 'Household Essentials',
    short: 'Household',
    description: 'Cleaning, laundry and kitchen essentials that keep the home running.',
    icon: SprayCan,
    tint: '#e4f0ec',
    image: null,
    subcategories: ['Cleaning', 'Laundry', 'Paper & Tissue'],
  },
  {
    slug: 'health-beauty',
    name: 'Health & Beauty',
    short: 'Beauty',
    description: 'Skincare, haircare and everyday personal care, with clean botanical formulas.',
    icon: Sparkles,
    tint: '#f6e4ef',
    image: personalCare,
    subcategories: ['Skincare', 'Hair Care', 'Oral Care'],
  },
]

export function getCategory(slug) {
  return categories.find((c) => c.slug === slug)
}

/** "Salads & Herbs" -> "salads-herbs", used in ?sub= query strings. */
export function subSlug(name) {
  return name
    .toLowerCase()
    .replace(/&/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// What shoppers see when they focus the empty search bar.
export const popularSearches = ['Avocados', 'Full cream milk', 'Boerewors', 'Sourdough', 'Rooibos', 'Free-range eggs']
