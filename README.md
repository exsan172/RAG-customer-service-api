# Customer Service API

REST API untuk chatbot RAG (Retrieval Augmented Generation) menggunakan ElysiaJS, ChromaDB, dan OpenAI.

## Fitur

- **POST /chat** - Chat dengan AI menggunakan konteks dari ChromaDB
- **Swagger UI** - Dokumentasi API di `/swagger`
- **RAG** - Menggunakan ChromaDB untuk semantic search

## Requirements

- [Bun](https://bun.sh/) (v1.x)
- [Ollama](https://ollama.ai/) (untuk lokal AI model)

## Instalasi

```bash
# Clone repository
git clone <repo-url>
cd customer-service

# Install dependencies
bun install
```

## Setting AI Model (Ollama)

Pastikan Ollama sudah terinstall dan model sudah di-pull:

```bash
# Install Ollama (jika belum)
curl -fsSL https://ollama.ai/install.sh | sh

# Pull model gemma-2-2b-it
ollama pull gemma-2-2b-it

# Verify model
ollama list
```

Start Ollama server:

```bash
ollama serve
```

## Run Server

```bash
bun run src/index.ts
```

Server berjalan di `http://localhost:3000`

## Seed Data RAG

```bash
bun run src/models/seed.ts
```

Atau dengan script:

```bash
bun run seed
```

### Format data.json

File `src/models/data.json` berisi array objek dengan format:

```json
[
    {
        "id": 1,
        "context": "Contoh konteks tentang produk atau layanan..."
    },
    {
        "id": 2,
        "context": "Konteks kedua..."
    }
]
```

- **id**: Nomor urut (integer)
- **context**: Teks yang akan digunakan sebagai konteks untuk RAG

Tambahkan data sesuai kebutuhan, lalu jalankan seed untuk menambahkan ke ChromaDB.

## API Usage

### POST /chat

**Request:**
```bash
curl -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{"question": "cara beli token listrik"}'
```

**Response (200 - Sukses):**
```json
{
  "message": "success",
  "data": "Jawaban AI berdasarkan konteks..."
}
```

**Response (400 - Validasi Error):**
```http
HTTP/1.1 400 Bad Request
```
```json
{
  "message": "error",
  "data": "question wajib di isi"
}
```

**Response (500 - Server Error):**
```http
HTTP/1.1 500 Internal Server Error
```
```json
{
  "message": "error",
  "data": "Internal server error"
}
```

## Ganti AI Model

Edit file `src/services/chat.service.ts`:

```typescript
const openai = new OpenAI({
    apiKey: "-",
    baseURL: "http://127.0.0.1:1234/v1",
});

// Ganti model sesuai Ollama
model: "gemma-2-2b-it",  // atau model lain: llama3, mistral, dll
```

Model tersedia cek di:
```bash
ollama list
```

## Swagger UI

- Dokumentasi: `http://localhost:3000/swagger`
- OpenAPI JSON: `http://localhost:3000/swagger/json`

## Struktur Project

```
src/
├── config/
│   └── index.ts         # ChromaDB config
├── controllers/
│   └── chat.controller.ts
├── models/
│   ├── data.json        # Data untuk RAG
│   └── seed.ts          # Seed script
├── routes/
│   └── chat.route.ts    # API routes
├── services/
│   └── chat.service.ts  # Business logic
├── types/
│   └── chat.ts         # Type definitions
└── index.ts            # Entry point
```

## Troubleshooting

### Ollama tidak konek
```bash
# Check Ollama status
ollama list

# Restart Ollama
pkill ollama
ollama serve
```

### ChromaDB error
```bash
# Install chromadb secara eksplisit jika ada issues
pip install chromadb
# atau
bun add chromadb
```

### Port 3000 sudah terpakai
Edit `src/index.ts` untuk ganti port:
```typescript
.listen(3001)  // ganti port
```

## License

MIT