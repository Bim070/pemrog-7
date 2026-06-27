import { Injectable, NotFoundException } from '@nestjs/common';

// Kita ekspor interface-nya di sini agar bisa dibaca oleh controller
export interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
    stock: number;
    isAvailable: boolean;
    createdAt: Date;
}

@Injectable()
export class ProductsService {
    private products: Product[] = [
        { id: 1, name: 'Laptop', price: 10000000, category: 'Elektronik', stock: 10, isAvailable: true, createdAt: new Date() },
        { id: 2, name: 'Mouse', price: 1500000, category: 'Aksesoris', stock: 50, isAvailable: true, createdAt: new Date() },
        { id: 3, name: 'Keyboard', price: 300000, category: 'Aksesoris', stock: 30, isAvailable: true, createdAt: new Date() },
        { id: 4, name: 'Monitor', price: 2500000, category: 'Elektronik', stock: 15, isAvailable: true, createdAt: new Date() },
        { id: 5, name: 'Headset', price: 500000, category: 'Audio', stock: 25, isAvailable: false, createdAt: new Date() },
    ];

    findAll(): Product[] {
        return this.products;
    }

    findOne(id: number): Product {
        const product = this.products.find((p) => p.id === id);
        if (!product) {
            throw new NotFoundException(`Produk dengan ID ${id} tidak ditemukan`);
        }
        return product;
    }

    create(newProduct: Partial<Product>): Product {
        const nextId = this.products.length > 0 ? Math.max(...this.products.map((p) => p.id)) + 1 : 1;
        const product: Product = {
            id: nextId,
            name: newProduct.name || 'Unknown Product',
            price: newProduct.price || 0,
            category: newProduct.category || 'General',
            stock: newProduct.stock !== undefined ? newProduct.stock : 0,
            isAvailable: newProduct.isAvailable !== undefined ? newProduct.isAvailable : true,
            createdAt: new Date(),
        };
        this.products.push(product);
        return product;
    }

    update(id: number, updateData: Partial<Product>): Product {
        const productIndex = this.products.findIndex((p) => p.id === id);
        if (productIndex === -1) {
            throw new NotFoundException(`Produk dengan ID ${id} tidak ditemukan untuk diupdate`);
        }
        const updatedProduct = { ...this.products[productIndex], ...updateData };
        this.products[productIndex] = updatedProduct;
        return updatedProduct;
    }

    remove(id: number): { message: string } {
        const productIndex = this.products.findIndex((p) => p.id === id);
        if (productIndex === -1) {
            throw new NotFoundException(`Produk dengan ID ${id} tidak ditemukan untuk dihapus`);
        }
        this.products.splice(productIndex, 1);
        return { message: `Produk dengan ID ${id} berhasil dihapus` };
    }

    findByCategory(category: string): Product[] {
        return this.products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }

    findAvailable(): Product[] {
        return this.products.filter((p) => p.stock > 0 && p.isAvailable === true);
    }
}