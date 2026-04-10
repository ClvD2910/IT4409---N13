# EduSpace - Nền tảng E-Learning

Nền tảng học trực tuyến hiện đại được xây dựng bằng Next.js, React, Tailwind CSS v4, và Lucide Icons. Hỗ trợ học qua video, quiz, thảo luận và video call trực tiếp.

## Tính năng

- **Trang chủ**: Hero section, danh mục khóa học, khóa học nổi bật
- **Lớp học trực tuyến**: Video player tùy chỉnh, sidebar khóa học, tabs thảo luận/ghi chú
- **Quiz/Bài kiểm tra**: Đếm ngược thời gian, progress bar, màn hình kết quả chi tiết
- **Video Call trực tiếp**: Phòng học trực tuyến kiểu Zoom/Google Meet
- **Dark mode**: Hỗ trợ chế độ sáng/tối
- **Responsive**: Hoạt động mượt mà trên mọi thiết bị

## Công nghệ sử dụng

- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Linting**: ESLint + eslint-config-next

## Hướng dẫn cài đặt

### Bước 1: Clone repository

```bash
git clone https://github.com/ClvD2910/IT4409---N13.git
cd IT4409---N13
```

### Bước 2: Cài đặt dependencies

```bash
npm install
```

Lệnh này sẽ cài đặt tất cả các packages cần thiết được liệt kê trong `package.json`:
- Next.js
- React & React DOM
- Tailwind CSS v4 với PostCSS plugin
- Lucide React (icons)
- ESLint

### Bước 3: Chạy development server

```bash
npm run dev
```

Server sẽ khởi động tại: **http://localhost:3000/**

## Scripts có sẵn

- `npm run dev` - Chạy development server với hot reload
- `npm run build` - Build project cho production
- `npm start` - Chạy production server
- `npm run lint` - Chạy ESLint để kiểm tra code

## Cấu trúc thư mục

```
elearning-platform/
├── public/              # Static assets
├── src/
│   ├── app/             # Next.js App Router
│   │   ├── layout.jsx   # Root layout
│   │   ├── globals.css  # Tailwind config & global styles
│   │   ├── page.jsx     # Trang chủ
│   │   ├── dashboard/
│   │   │   └── page.jsx # Lớp học
│   │   ├── quiz/
│   │   │   └── page.jsx # Bài kiểm tra
│   │   └── live/
│   │       └── page.jsx # Video call
│   ├── components/      # Shared components
│   │   ├── Layout.jsx
│   │   ├── VideoPlayer.jsx
│   │   ├── ContentTabs.jsx
│   │   └── ThemeProvider.jsx
│   ├── views/           # Page view components
│   │   ├── HomePage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── QuizPage.jsx
│   │   └── LiveCallPage.jsx
│   └── data/
│       └── mockData.js  # Mock data
├── .gitignore
├── jsconfig.json        # Path aliases (@/)
├── next.config.mjs      # Next.js configuration
├── postcss.config.mjs   # PostCSS configuration
├── package.json
└── README.md
```

## License

MIT License
