var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BadRequestException, Injectable } from '@nestjs/common';
let ProductsService = class ProductsService {
    products = [];
    nextId = 1;
    getAll() {
        return this.products;
    }
    addProduct(title) {
        if (typeof title !== 'string' || title.trim() === '') {
            throw new BadRequestException(`Название товара не должно быть пустым${typeof title === 'string' ? ` (получено: «${title}»)` : ''}`);
        }
        const newProduct = {
            id: this.nextId,
            title: title.trim(),
        };
        this.nextId = this.nextId + 1;
        this.products.push(newProduct);
        return newProduct;
    }
};
ProductsService = __decorate([
    Injectable()
], ProductsService);
export { ProductsService };
//# sourceMappingURL=products.service.js.map