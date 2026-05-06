# GERO ELECTRO — App Web

## Requisitos previos
- Node.js >= 18
- MySQL corriendo localmente
- npm

---

## 1. Clonar y preparar

```bash
git clone <repo>
cd gero-electro
```

---

## 2. Backend

```bash
cd backend
npm install
```

Copiá el archivo de variables de entorno:

```bash
cp .env.example .env
```

Editá `.env` con tus credenciales de MySQL:

```
DATABASE_URL="mysql://root:TU_PASSWORD@localhost:3306/gero_electro"
PORT=3001
ADMIN_PASSWORD=geroelectro2025
```

Corré las migraciones y el seed:

```bash
npx prisma migrate dev --name init
npx prisma db seed
```

Iniciá el servidor:

```bash
npm run dev
```

El backend queda en **http://localhost:3001**

---

## 3. Frontend

```bash
cd ../frontend
npm install
```

Copiá el archivo de variables de entorno:

```bash
cp .env.example .env
```

El `.env` del frontend ya viene configurado para desarrollo local.

Iniciá el frontend:

```bash
npm run dev
```

El frontend queda en **http://localhost:5173**

---

## 4. Acceso al panel admin

Ingresá a **http://localhost:5173/admin**

Contraseña por defecto: `geroelectro2025`

---

## 5. Flujo de uso

1. Los productos se crean con `active: false` por defecto
2. Desde el panel admin, el dueño puede activar/desactivar con un click
3. Solo los productos activos se muestran en la landing pública

---

## Scripts útiles

| Comando | Descripción |
|---|---|
| `npx prisma studio` | Explorador visual de la base de datos |
| `npx prisma migrate reset` | Resetear y volver a seedear |
| `npx prisma generate` | Regenerar el cliente Prisma |
