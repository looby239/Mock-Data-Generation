# AI Mock Data Generator

Ứng dụng Next.js sinh dữ liệu giả đúng schema cho Developer và Tester. Hỗ trợ chạy hoàn toàn offline ở mock mode hoặc dùng OpenAI GPT-5 Nano.

## Tính năng

- Sinh Customer, Product và Employee.
- Chọn số lượng từ 1 đến 100 và quốc gia.
- Validate request lẫn output bằng Zod.
- OpenAI structured output với GPT-5 Nano.
- Mock mode không cần API key.
- Xem, copy, tải xuống và xóa JSON.
- Giao diện responsive cho desktop và mobile.

## Cài đặt

```bash
npm install
cp .env.example .env
npm run dev
```

Trên PowerShell, có thể dùng `Copy-Item .env.example .env`.

## Environment

```env
OPENAI_API_KEY=
OPENAI_MODEL=gpt-5-nano
AI_MOCK_MODE=true
```

### Chạy với OpenAI

```env
AI_MOCK_MODE=false
OPENAI_API_KEY=your_api_key
OPENAI_MODEL=gpt-5-nano
```

API key chỉ được đọc ở server route, không được gửi xuống trình duyệt.

## API

`POST /api/generate`

```bash
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "type": "customer",
    "count": 5,
    "country": "Vietnam"
  }'
```

Response thành công:

```json
{"success":true,"type":"customer","count":1,"country":"Vietnam","data":[{"id":"CUS-001","name":"Minh Anh","email":"minh.anh@example.com","phone":"+00-555-1000","city":"Hồ Chí Minh","country":"Vietnam"}]}
```

Response lỗi:

```json
{"success":false,"error":"Dữ liệu đầu vào không hợp lệ."}
```

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
```

## Giới hạn

- Tối đa 100 bản ghi mỗi request.
- Dữ liệu chỉ dành cho development và testing, không dùng như dữ liệu người dùng thật.
- Chất lượng bản địa hóa theo quốc gia phụ thuộc model khi dùng OpenAI mode.
- Mock mode dùng bộ mẫu gọn nhẹ và chỉ mô phỏng bản địa hóa ở mức cơ bản.

Các request/response mẫu đầy đủ nằm trong thư mục `examples/`.
