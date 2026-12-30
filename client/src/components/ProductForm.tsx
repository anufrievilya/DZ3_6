import { useState, type FormEvent } from 'react'

type ProductFormProps = {
  onAdd: (title: string) => Promise<boolean>
  isSending: boolean
  serverError: string
}

export default function ProductForm({ onAdd, isSending, serverError }: ProductFormProps) {
  const [title, setTitle] = useState('')
  const [formError, setFormError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanTitle = title.trim()

    // Пустое название и название из одних пробелов не отправляем.
    if (cleanTitle === '') {
      setFormError('Введите название товара')
      return
    }

    setFormError('')
    const isAdded = await onAdd(cleanTitle)

    // Если сервер сохранил товар, очищаем поле для следующего ввода.
    if (isAdded) {
      setTitle('')
    }
  }

  return (
    <form className="product-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="product-title">Название товара</label>
      <div className="form-row">
        <input
          id="product-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Например, Хлеб"
          disabled={isSending}
        />
        <button type="submit" disabled={isSending}>
          {isSending ? 'Добавляем…' : 'Добавить товар'}
        </button>
      </div>
      {formError !== '' && (
        <p className="form-error" role="alert">
          {formError}
        </p>
      )}
      {serverError !== '' && (
        <p className="form-error" role="alert">
          {serverError}
        </p>
      )}
    </form>
  )
}
