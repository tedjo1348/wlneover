# Waline + Neon + Vercel Template

Template server Waline yang siap deploy ke Vercel menggunakan database Neon.

## 1 Install

npm install

## 2 Environment Variables di Vercel

Tambahkan:

POSTGRES_URL

Isi dengan connection string Neon:

postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require

## 3 Deploy

Upload repository ini ke GitHub lalu import ke Vercel.

## 4 Endpoint

Waline Server:
/
Admin Panel:
/ui

Custom API Reaction:
/api/reactions

## 5 Client Setup

<script type="module">
import { init } from 'https://unpkg.com/@waline/client@v3/dist/waline.mjs';

init({
  el: '#waline',
  serverURL: 'https://YOUR_DOMAIN.vercel.app'
});
</script>