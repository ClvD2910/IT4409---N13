# EduSpace - Nền tảng E-Learning

Nền tảng học trực tuyến hiện đại được xây dựng bằng React, Tailwind CSS v4, và Lucide Icons. Hỗ trợ học qua video, quiz, thảo luận và video call trực tiếp.

## Tính năng

- **Trang chủ**: Hero section, danh mục khóa học, khóa học nổi bật
- **Lớp học trực tuyến**: Video player tùy chỉnh, sidebar khóa học, tabs thảo luận/ghi chú
- **Quiz/Bài kiểm tra**: Đếm ngược thời gian, progress bar, màn hình kết quả chi tiết
- **Video Call trực tiếp**: Phòng học trực tuyến kiểu Zoom/Google Meet
- **Dark mode**: Hỗ trợ chế độ sáng/tối
- **Responsive**: Hoạt động mượt mà trên mọi thiết bị

## Công nghệ sử dụng

- **Framework**: React 19.2.4
- **Build tool**: Vite 8.0.4
- **Styling**: Tailwind CSS v4.2.2
- **Icons**: Lucide React 1.8.0
- **Linting**: ESLint 9.39.4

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
- React & React DOM
- Vite
- Tailwind CSS v4 với Vite plugin
- Lucide React (icons)
- ESLint và các plugins

### Bước 3: Chạy development server

```bash
npm run dev
```

Server sẽ khởi động tại: **http://localhost:5173/**

## Scripts có sẵn

- `npm run dev` - Chạy development server với hot reload
- `npm run build` - Build project cho production (output trong thư mục `dist/`)
- `npm run preview` - Preview bản build production
- `npm run lint` - Chạy ESLint để kiểm tra code

## Cấu trúc thư mục

```
elearning-platform/
├── public/              # Static assets
├── src/
│   ├── components/      # Shared components
│   │   ├── Layout.jsx
│   │   ├── VideoPlayer.jsx
│   │   └── ContentTabs.jsx
│   ├── pages/           # Page components
│   │   ├── HomePage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── QuizPage.jsx
│   │   └── LiveCallPage.jsx
│   ├── data/
│   │   └── mockData.js  # Mock data
│   ├── App.jsx          # Main router
│   ├── main.jsx         # Entry point
│   └── index.css        # Tailwind config & global styles
├── .gitignore
├── package.json
├── vite.config.js       # Vite configuration
└── README.md
```

## License

MIT License
