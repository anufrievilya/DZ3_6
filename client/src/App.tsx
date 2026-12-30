import { useEffect, useState } from 'react'
import ProductForm from './components/ProductForm'
import ProductList from './components/ProductList'
import type { Product } from './types'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [sendError, setSendError] = useState('')
  const [isSending, setIsSending] = useState(false)

  // При открытии страницы загружаем список товаров с сервера NestJS.
  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch('/api/products')

        if (!response.ok) {
          throw new Error('Сервер вернул ошибку')
        }

        const data: Product[] = await response.json()
        if (!Array.isArray(data)) {
          throw new Error('Сервер прислал не список')
        }

        setProducts(data)
      } catch {
        setLoadError('Не удалось загрузить товары. Проверьте, запущен ли сервер.')
      } finally {
        setIsLoading(false)
      }
    }

    loadProducts()
  }, [])

  // Отправляем новый товар на сервер и берём запись из ответа сервера.
  async function addProduct(title: string): Promise<boolean> {
    setIsSending(true)
    setSendError('')

    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      })

      if (!response.ok) {
        let errorText = `Не удалось добавить товар (код ${response.status})`

        // Сервер NestJS при ошибке присылает JSON с полем message.
        try {
          const errorData: { message?: unknown } = await response.json()
          if (typeof errorData.message === 'string' && errorData.message.trim() !== '') {
            errorText = errorData.message
          }
        } catch {
          // Если ответ не JSON, остаётся общий текст ошибки.
        }

        setSendError(errorText)
        return false
      }

      const newProduct: Product = await response.json()
      setProducts((oldProducts) => [...oldProducts, newProduct])
      return true
    } catch {
      setSendError('Не удалось добавить товар: сервер недоступен')
      return false
    } finally {
      // Кнопка снова станет активной, когда запрос закончится.
      setIsSending(false)
    }
  }

  return (
    <div className="page">
      <header className="page-header">
        <p className="eyebrow">Домашнее задание 6</p>
        <h1>Товары</h1>
        <p className="lead">
          Небольшой список товаров: React загружает и добавляет записи через сервер NestJS.
          Данные хранятся в памяти сервера.
        </p>
      </header>

      <main className="card">
        <ProductForm onAdd={addProduct} isSending={isSending} serverError={sendError} />

        <section className="list-block">
          <div className="list-header">
            <h2>Список товаров</h2>
            <p className="hint">После перезапуска сервера список очищается.</p>
          </div>

          {isLoading && <p className="status">Загрузка товаров…</p>}

          {!isLoading && loadError !== '' && (
            <p className="status error" role="alert">
              {loadError}
            </p>
          )}

          {!isLoading && loadError === '' && <ProductList products={products} />}
        </section>
      </main>
    </div>
  )
}
