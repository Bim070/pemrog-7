import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe, Logger } from '@nestjs/common';
import { ProductsService, Product } from './products.service';

@Controller('products')
export class ProductsController {
  private readonly logger = new Logger(ProductsController.name);

  constructor(private readonly productsService: ProductsService) {}

  @Get('available')
  getAvailable(): Product[] {
    this.logger.log('Mengakses GET /products/available');
    return this.productsService.findAvailable();
  }

  @Get('category/:category')
  getByCategory(@Param('category') category: string): Product[] {
    this.logger.log(`Mengakses GET /products/category/${category}`);
    return this.productsService.findByCategory(category);
  }

  @Get()
  getAll(): Product[] {
    this.logger.log('Mengakses GET /products');
    return this.productsService.findAll();
  }

  @Get(':id')
  getById(@Param('id', ParseIntPipe) id: number): Product {
    this.logger.log(`Mengakses GET /products/${id}`);
    return this.productsService.findOne(id);
  }

  @Post()
  createProduct(@Body() body: Partial<Product>): Product {
    this.logger.log('Menerima request POST /products (Tambah Produk Baru)');
    return this.productsService.create(body);
  }

  @Put(':id')
  updateProduct(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: Partial<Product>,
  ): Product {
    this.logger.log(`Menerima request PUT /products/${id} (Update Produk)`);
    return this.productsService.update(id, body);
  }

  @Delete(':id')
  deleteProduct(@Param('id', ParseIntPipe) id: number) {
    this.logger.log(`Menerima request DELETE /products/${id} (Hapus Produk)`);
    return this.productsService.remove(id);
  }
}