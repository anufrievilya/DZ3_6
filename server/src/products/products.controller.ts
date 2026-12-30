import { Body, Controller, Get, Post } from '@nestjs/common'
import type { Product } from './product.interface.js'
import { ProductsService } from './products.service.js'

@Controller('products')
export class ProductsController {
  // Сервис приходит в контроллер через конструктор.
  constructor(private readonly productsService: ProductsService) {}

  // GET /products — вернуть список товаров.
  @Get()
  getProducts(): Product[] {
    return this.productsService.getAll()
  }

  // POST /products — принять { "title": "..." } и вернуть новый товар.
  @Post()
  createProduct(@Body() body: { title?: unknown } | undefined): Product {
    return this.productsService.addProduct(body?.title)
  }
}
