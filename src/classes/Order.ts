
// Rendelés Osztály (Order Class)

// Tulajdonságok: Rendelési ID (string), Termékek listája (Product[]), Rendelés állapota (enum: Új, Feldolgozás alatt, Kiszállítva)
// Metódusok:
// Konstruktor a rendelés létrehozásához a kiválasztott termékekkel
// Rendelés állapotának frissítése
// Rendelés összegzése (termékek árainak összege)


import { Product } from "./Product";

export enum OrderStatus {
  New = "Új",
  InProgress = "Feldolgozás alatt",
  Delivered = "Kiszállítva",
}

export class Order {
  private orderId: string;
  private products: Product[];
  private status: OrderStatus;

  constructor(orderId: string, products: Product[]) {
    this.orderId = orderId;
    this.products = products;
    this.status = OrderStatus.New;
  }

  public updateStatus(status: OrderStatus): void {
    this.status = status;
  }

  public getTotalPrice(): number {
    return this.products.reduce((sum, product) => sum + product.getPrice(), 0);
  }

  
}
