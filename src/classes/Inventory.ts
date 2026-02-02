// Készletkezelő Osztály (Inventory Class)
// Tulajdonságok: Termékek listája (Product[] típusú)

import { Product } from "./Product"
                  

export class Inventory {
  private products: Product[] = [];

  public addProduct(product: Product): void {
    const alreadyExists = this.products.some(p => p.getId() === product.getId());
    if (alreadyExists) {
      throw new Error(`Már létezik termék ezzel az ID-val: ${product.getId()}`);
    }
    this.products.push(product);
  }

  public removeProduct(id: string): void {
    const before = this.products.length;
    this.products = this.products.filter(product => product.getId() !== id);

    if (this.products.length === before) {
      throw new Error(`Nincs ilyen ID-val termék a készletben: ${id}`);
    }
  }

  public findProduct(idOrName: string): Product | undefined {
    return this.products.find(
      product =>
        product.getId() === idOrName ||
        product.getName().toLowerCase() === idOrName.toLowerCase()
    );
  }

  // public listProducts(): Product[] {
  //   return this.products;
  // }

 public listProducts(): Product[] {
  return [...this.products];
}



  public findProductsByIds(ids: string[]): Product[] {
    return ids
      .map((id) => this.findProduct(id))
      .filter((p): p is Product => p !== undefined);
  }
}
