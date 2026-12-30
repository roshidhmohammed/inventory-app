# Inventory App

## Inventory table

```prisma
model Inventory {
  id        Uuid      @id @onCreate(uuid())
  name      Varchar(255)
  quantity  Int
  createdAt DateTime @default(now())

  @@check(expression: sql`char_length(trim(name)) > 0`, name: "inventory_name_not_blank")
  @@check(expression: sql`quantity > 0`, name: "inventory_quantity_positive")
  @@unique([name], map: "inventory_name_unique")
  @@map("inventory")
}
```

### Parameterized insert

Create an inventory record through the Prisma ORM. The ORM safely passes the values to the database:

```ts
await prisma.orm.public.Inventory.create({
  name: "mouse",
  quantity: 10,
});
```

The ORM generates the ID and timestamp according to the model configuration.

[View the demo app](https://inventory-app-one-flame.vercel.app/)

Follow the repository instructions below to set up and run the application.

1. **Set up and run the frontend**

   Click the [Frontend repository](./frontend) link and follow the setup instructions in [Frontend README](./frontend/README.md).

2. **Set up and run the backend**

   Click the [Backend repository](./backend) link and follow the setup instructions in [Backend README](./backend/README.md).

3. **Test valid and invalid requests**

   After the backend starts successfully, test the application on the live production app or on the locally running app.

   ### Valid requests

   - Enter a name containing characters, for example: `mouse` or `keyboard`.
   - Do not leave the name empty or contain only whitespace.
   - Enter the quantity as a positive whole number greater than `0`.

   ### Invalid requests

   - Enter an empty name or a name containing only whitespace.
   - Enter a quantity of `0`, a negative integer, or a decimal number.

## Test with Postman

Send `POST` requests to:

```text
http://localhost:8000/api/inventory
```

Set the request **Headers** to:

```text
Content-Type: application/json
```

### Valid request

Use the **raw** request body with the **JSON** format:

```json
{
  "name": "mouse",
  "quantity": 10
}
```

The request should succeed and return a `201 Created` response.

### Invalid requests

Test an empty or whitespace-only name:

```json
{
  "name": "   ",
  "quantity": 10
}
```

Test a quantity that is `0`, negative, or decimal:

```json
{
  "name": "keyboard",
  "quantity": -1
}
```

```json
{
  "name": "keyboard",
  "quantity": 2.5
}
```

Invalid requests should return a `400 Bad Request` response.