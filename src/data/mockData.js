// ─── Mock Data for E-Learning Platform ───

// ── User ──
export const currentUser = {
  name: "Nguyễn Văn An",
  initials: "NA",
  email: "an.nguyen@email.com",
  avatar: null,
};

// ── Course Categories ──
export const categories = [
  { id: 1, name: "Công nghệ thông tin", icon: "Monitor", count: 320, color: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400" },
  { id: 2, name: "Kinh doanh", icon: "Briefcase", count: 210, color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400" },
  { id: 3, name: "Thiết kế", icon: "Palette", count: 185, color: "bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400" },
  { id: 4, name: "Marketing", icon: "Megaphone", count: 150, color: "bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-400" },
  { id: 5, name: "Ngôn ngữ", icon: "Globe", count: 98, color: "bg-rose-100 text-rose-600 dark:bg-rose-900/40 dark:text-rose-400" },
  { id: 6, name: "Khoa học dữ liệu", icon: "BarChart3", count: 134, color: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/40 dark:text-cyan-400" },
];

// ── Featured Courses ──
export const featuredCourses = [
  { id: 1, title: "React & Node.js Full-Stack", instructor: "TS. Trần Minh Tuấn", rating: 4.8, reviews: 2340, price: "1.200.000₫", enrolled: 8500, thumbnail: null, category: "IT", level: "Trung cấp" },
  { id: 2, title: "Python cho Data Science", instructor: "PGS. Lê Hoàng Nam", rating: 4.9, reviews: 3100, price: "990.000₫", enrolled: 12000, thumbnail: null, category: "Data", level: "Cơ bản" },
  { id: 3, title: "UX/UI Design Masterclass", instructor: "Nguyễn Thị Lan", rating: 4.7, reviews: 1850, price: "1.500.000₫", enrolled: 5200, thumbnail: null, category: "Design", level: "Nâng cao" },
  { id: 4, title: "Digital Marketing A-Z", instructor: "Phạm Đức Anh", rating: 4.6, reviews: 2100, price: "850.000₫", enrolled: 9800, thumbnail: null, category: "Marketing", level: "Cơ bản" },
  { id: 5, title: "Machine Learning cơ bản", instructor: "TS. Vũ Quốc Bảo", rating: 4.8, reviews: 1600, price: "1.800.000₫", enrolled: 4300, thumbnail: null, category: "AI", level: "Trung cấp" },
  { id: 6, title: "Business Analytics", instructor: "MBA. Hoàng Minh", rating: 4.5, reviews: 980, price: "1.100.000₫", enrolled: 3200, thumbnail: null, category: "Business", level: "Trung cấp" },
];

// ── Course Syllabus (for Dashboard) ──
export const courseData = {
  id: 1,
  title: "React & Node.js - Xây dựng ứng dụng Full-Stack",
  instructor: "TS. Trần Minh Tuấn",
  progress: 35,
  modules: [
    {
      id: 1, title: "Module 1: Giới thiệu React",
      lessons: [
        { id: 101, title: "React là gì?", type: "video", duration: "12:30", completed: true },
        { id: 102, title: "Cài đặt môi trường", type: "video", duration: "08:45", completed: true },
        { id: 103, title: "Kiểm tra kiến thức cơ bản", type: "quiz", duration: "10 câu", completed: true },
        { id: 104, title: "Tài liệu tham khảo", type: "document", duration: "5 phút đọc", completed: false },
      ],
    },
    {
      id: 2, title: "Module 2: Components & Props",
      lessons: [
        { id: 201, title: "Functional Components", type: "video", duration: "15:20", completed: true },
        { id: 202, title: "Props và cách truyền dữ liệu", type: "video", duration: "18:10", completed: false },
        { id: 203, title: "Thực hành Live Session", type: "live", duration: "45 phút", completed: false },
        { id: 204, title: "Bài tập Components", type: "quiz", duration: "8 câu", completed: false },
      ],
    },
    {
      id: 3, title: "Module 3: State & Lifecycle",
      lessons: [
        { id: 301, title: "useState Hook", type: "video", duration: "20:00", completed: false },
        { id: 302, title: "useEffect Hook", type: "video", duration: "22:15", completed: false },
        { id: 303, title: "Quản lý state phức tạp", type: "document", duration: "8 phút đọc", completed: false },
        { id: 304, title: "Quiz: State Management", type: "quiz", duration: "12 câu", completed: false },
      ],
    },
    {
      id: 4, title: "Module 4: React Router & Navigation",
      lessons: [
        { id: 401, title: "Cài đặt React Router", type: "video", duration: "10:30", completed: false },
        { id: 402, title: "Dynamic Routes", type: "video", duration: "14:00", completed: false },
        { id: 403, title: "Workshop trực tiếp", type: "live", duration: "60 phút", completed: false },
      ],
    },
  ],
};

// ── Current Lesson ──
export const currentLesson = {
  id: 202,
  title: "Props và cách truyền dữ liệu",
  type: "video",
  duration: "18:10",
  description: `Trong bài học này, chúng ta sẽ tìm hiểu chi tiết về Props trong React - một khái niệm quan trọng giúp truyền dữ liệu giữa các components.

Nội dung chính:
• Props là gì và tại sao cần sử dụng Props
• Cách truyền Props từ component cha sang component con
• Default Props và PropTypes
• Destructuring Props
• Children Props và Render Props pattern

Sau bài học, bạn sẽ có thể:
• Hiểu rõ luồng dữ liệu một chiều trong React
• Sử dụng Props để tạo các component tái sử dụng
• Áp dụng các best practices khi làm việc với Props`,
};

// ── Discussion / Q&A ──
export const discussionData = [
  {
    id: 1,
    user: { name: "Lê Thị Mai", initials: "LM" },
    time: "2 giờ trước",
    content: "Thầy ơi, sự khác nhau giữa Props và State là gì ạ? Em thấy cả hai đều giữ dữ liệu cho component.",
    likes: 12,
    replies: [
      {
        id: 11,
        user: { name: "TS. Trần Minh Tuấn", initials: "TT", isInstructor: true },
        time: "1 giờ trước",
        content: "Câu hỏi rất hay! Props là dữ liệu được truyền từ component cha (read-only), còn State là dữ liệu nội bộ của component và có thể thay đổi được. Module 3 sẽ giải thích kỹ hơn nhé!",
        likes: 8,
      },
      {
        id: 12,
        user: { name: "Phạm Văn Hùng", initials: "PH" },
        time: "45 phút trước",
        content: "Em cũng thắc mắc câu này. Cảm ơn thầy đã giải đáp ạ!",
        likes: 3,
      },
    ],
  },
  {
    id: 2,
    user: { name: "Nguyễn Hoàng Nam", initials: "NH" },
    time: "5 giờ trước",
    content: "Khi nào nên dùng default props và khi nào nên dùng default parameter trong destructuring ạ?",
    likes: 7,
    replies: [
      {
        id: 21,
        user: { name: "TS. Trần Minh Tuấn", initials: "TT", isInstructor: true },
        time: "4 giờ trước",
        content: "Hiện tại nên dùng default parameter trong destructuring vì đó là JS thuần. defaultProps sẽ bị deprecated trong React tương lai.",
        likes: 15,
      },
    ],
  },
  {
    id: 3,
    user: { name: "Trần Thị Hương", initials: "TH" },
    time: "1 ngày trước",
    content: "Tip: dùng PropTypes hoặc TypeScript để validate props sẽ giúp code an toàn hơn rất nhiều!",
    likes: 20,
    replies: [],
  },
];

// ── Notes ──
export const notesData = [
  { id: 1, timestamp: "02:30", content: "Props = Properties, dữ liệu truyền từ parent → child" },
  { id: 2, timestamp: "05:15", content: "Props là immutable (không thể thay đổi từ component con)" },
  { id: 3, timestamp: "10:42", content: "Destructuring props: const { name, age } = props" },
];

// ── Quiz Data ──
export const quizData = {
  title: "Kiểm tra kiến thức: Components & Props",
  totalQuestions: 10,
  timeLimit: 900, // 15 minutes in seconds
  questions: [
    {
      id: 1,
      question: "Props trong React là viết tắt của từ gì?",
      options: ["Properties", "Propositions", "Protocols", "Procedures"],
      correct: 0,
    },
    {
      id: 2,
      question: "Props trong React có đặc tính gì quan trọng?",
      options: ["Có thể thay đổi (mutable)", "Chỉ đọc (read-only)", "Chỉ truyền được số", "Tự động cập nhật"],
      correct: 1,
    },
    {
      id: 3,
      question: "Cách nào đúng để truyền props cho component con?",
      options: [
        '<Child props={value} />',
        '<Child value />',
        '<Child name="John" />',
        '<Child => value />',
      ],
      correct: 2,
    },
    {
      id: 4,
      question: "Làm thế nào để truy cập props trong Functional Component?",
      options: [
        "this.props.name",
        "props.name (tham số function)",
        "getProps().name",
        "React.props.name",
      ],
      correct: 1,
    },
    {
      id: 5,
      question: "Children props được sử dụng khi nào?",
      options: [
        "Khi muốn truyền số",
        "Khi muốn wrap nội dung bên trong component",
        "Khi muốn tạo state",
        "Khi muốn gọi API",
      ],
      correct: 1,
    },
    {
      id: 6,
      question: "Đâu là cách destructure props đúng?",
      options: [
        "function App([name, age]) {}",
        "function App({name, age}) {}",
        "function App(name, age) {}",
        "function App<name, age>() {}",
      ],
      correct: 1,
    },
    {
      id: 7,
      question: "PropTypes dùng để làm gì?",
      options: [
        "Tạo component mới",
        "Validate kiểu dữ liệu của props",
        "Thay đổi state",
        "Kết nối API",
      ],
      correct: 1,
    },
    {
      id: 8,
      question: "Khi không truyền props, giá trị mặc định được đặt ở đâu?",
      options: [
        "Trong useState",
        "Trong componentDidMount",
        "Trong defaultProps hoặc default parameter",
        "Không thể đặt giá trị mặc định",
      ],
      correct: 2,
    },
    {
      id: 9,
      question: "Luồng dữ liệu trong React thông qua Props là gì?",
      options: [
        "Two-way binding",
        "One-way data flow (top-down)",
        "Circular flow",
        "Random flow",
      ],
      correct: 1,
    },
    {
      id: 10,
      question: "Render Props pattern là gì?",
      options: [
        "Truyền function như một prop để control rendering",
        "Render nhiều component cùng lúc",
        "Tự động render khi props thay đổi",
        "Render component trên server",
      ],
      correct: 0,
    },
  ],
};

// ── Live Session Participants ──
export const liveSessionData = {
  title: "Workshop: Xây dựng Todo App với React",
  instructor: { name: "TS. Trần Minh Tuấn", initials: "TT" },
  participants: [
    { id: 1, name: "Lê Thị Mai", initials: "LM", isMuted: false, hasCamera: true },
    { id: 2, name: "Phạm Văn Hùng", initials: "PH", isMuted: true, hasCamera: true },
    { id: 3, name: "Nguyễn Hoàng Nam", initials: "NH", isMuted: true, hasCamera: false },
    { id: 4, name: "Trần Thị Hương", initials: "TH", isMuted: false, hasCamera: true },
    { id: 5, name: "Vũ Đức Minh", initials: "VM", isMuted: true, hasCamera: true },
    { id: 6, name: "Đặng Quốc Bảo", initials: "DB", isMuted: true, hasCamera: false },
  ],
  chatMessages: [
    { id: 1, user: "Lê Thị Mai", time: "14:02", message: "Thầy ơi, folder structure nên tổ chức thế nào ạ?" },
    { id: 2, user: "TS. Trần Minh Tuấn", time: "14:03", message: "Mình sẽ demo ngay bây giờ nhé!", isInstructor: true },
    { id: 3, user: "Phạm Văn Hùng", time: "14:05", message: "Dạ em theo kịp rồi ạ" },
    { id: 4, user: "Nguyễn Hoàng Nam", time: "14:06", message: "Thầy có thể giải thích lại phần useEffect không ạ?" },
    { id: 5, user: "TS. Trần Minh Tuấn", time: "14:07", message: "Được, để thầy quay lại phần đó sau khi xong demo nhé.", isInstructor: true },
  ],
};
