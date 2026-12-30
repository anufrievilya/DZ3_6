import { useState } from 'react'
import type { Product } from '../types'

type ProductListProps = {
  products: Product[]
}

// Варианты сортировки списка.
type SortMode = 'new' | 'az' | 'za'

// Список товаров с поиском по названию, сортировкой и счётчиком.
export default function ProductList({ products }: ProductListProps) {
  const [searchText, setSearchText] = useState('')
  const [sortMode, setSortMode] = useState<SortMode>('new')

  // Сначала ищем товары по названию, а потом сортируем копию массива.
  const cleanSearch = searchText.trim().toLowerCase()
  const foundProducts = products.filter((product) =>
    product.title.toLowerCase().includes(cleanSearch),
  )
  const sortedProducts = [...foundProducts].sort((first, second) => {
    if (sortMode === 'az') {
      return first.title.localeCompare(second.title, 'ru')
    }

    if (sortMode === 'za') {
      return second.title.localeCompare(first.title, 'ru')
    }

    // «Сначала новые»: у нового товара номер больше.
    return second.id - first.id
  })

  if (products.length === 0) {
    return <p className="empty">Пока нет товаров. Добавьте первый товар!</p>
  }

  return (
    <div>
      <div className="list-controls">
        <div className="control">
          <label htmlFor="list-search">Поиск по списку</label>
          <input
            id="list-search"
            type="text"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Например, хлеб"
          />
        </div>
        <div className="control">
          <label htmlFor="list-sort">Сортировка</label>
          <select
            id="list-sort"
            value={sortMode}
            onChange={(event) => setSortMode(event.target.value as SortMode)}
          >
            <option value="new">Сначала новые</option>
            <option value="az">По названию: А–Я</option>
            <option value="za">По названию: Я–А</option>
          </select>
        </div>
      </div>

      <p className="counter">Показано товаров: {sortedProducts.length} из {products.length}</p>

      {sortedProducts.length === 0 ? (
        <p className="empty">Ничего не найдено</p>
      ) : (
        <ul className="product-list">
          {sortedProducts.map((product) => (
            <li key={product.id} className="product-item">
              <span className="product-id">#{product.id}</span>
              <span className="product-title">{product.title}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
