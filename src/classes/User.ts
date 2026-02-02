// Felhasználó Osztály (User Class)

// Tulajdonságok: Felhasználói ID (string), Név (string), Email (string)
// Metódusok:
// Konstruktor a felhasználói fiók létrehozásához
// Rendelés leadása (létrehoz egy új Order példányt a kiválasztott termékekkel)

// User.ts
import { Inventory } from "./Inventory";
import { Order } from "./Order";
import { Product } from "./Product";

export class User {
  private userId: string;
  private name: string;
  private email: string;

  constructor(userId: string, name: string, email: string) {
    this.userId = userId;
    this.name = name;
    this.email = email;
  }

  public placeOrder(orderId: string, productIds: string[], inventory: Inventory): Order {
    const products: Product[] = inventory.findProductsByIds(productIds);

    if (products.length !== productIds.length) {
      const foundIds = new Set(products.map(p => p.getId()));
      const missing = productIds.filter(id => !foundIds.has(id));
      throw new Error(`Néhány termék nem található a készletben: ${missing.join(", ")}`);
    }

    return new Order(orderId, products);
  }
}
