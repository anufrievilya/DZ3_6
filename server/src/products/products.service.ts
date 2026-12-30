import { BadRequestException, Injectable } from '@nestjs/common'
import type { Product } from './product.interface.js'

@Injectable()
export class ProductsService {
  // Массив товаров хранится в памяти.
  // После перезапуска сервера он снова становится пустым.
  private products: Product[] = []
  private nextId = 1

  // Отдаём все товары, которые сейчас лежат в памяти.
  getAll(): Product[] {
    return this.products
  }

  // Проверяем название и добавляем новый товар в массив.
  addProduct(title: unknown): Product {
    if (typeof title !== 'string' || title.trim() === '') {
      // Вложенный шаблон: показываем, что именно пришло в поле title.
      throw new BadRequestException(
        `Название товара не должно быть пустым${typeof title === 'string' ? ` (получено: «${title}»)` : ''}`,
      )
    }

    const newProduct: Product = {
      id: this.nextId,
      title: title.trim(),
    }

    this.nextId = this.nextId + 1
    this.products.push(newProduct)
    return newProduct
  }
}
