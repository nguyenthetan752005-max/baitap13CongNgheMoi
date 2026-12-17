const express = require("express");
const cors = require("cors");
const { centerInfo, courses } = require("./data");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Root endpoint for quick check on browser
app.get("/", (req, res) => {
  res.json({
    message: "Backend Trung tâm Đào tạo Tin học đang hoạt động",
    endpoints: [
      "GET /health",
      "GET /api/center",
      "GET /api/courses",
      "GET /api/courses?status=true",
      "GET /api/courses/search?name=React",
      "GET /api/courses/:id",
    ],
  });
});

// Chức năng 1: Kiểm tra trạng thái Server
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Server đang hoạt động bình thường",
    timestamp: new Date().toISOString(),
  });
});

// Chức năng 2: Lấy thông tin trung tâm
app.get("/api/center", (req, res) => {
  res.status(200).json(centerInfo);
});

// Chức năng 3: Hiển thị danh sách khóa học (hỗ trợ lọc theo tham số status)
app.get("/api/courses", (req, res) => {
  const { status } = req.query;

  if (status !== undefined) {
    const normalized = String(status).toLowerCase();
    if (normalized !== "true" && normalized !== "false") {
      return res.status(400).json({
        message: "Tham số status không hợp lệ. Vui lòng dùng true hoặc false.",
      });
    }
    const isOpen = normalized === "true";
    const filteredCourses = courses.filter((course) => course.status === isOpen);
    return res.status(200).json(filteredCourses);
  }

  return res.status(200).json(courses);
});

// Chức năng 5: Tìm kiếm khóa học theo tên (không phân biệt hoa thường)
// Đặt trước /api/courses/:id để tránh Express hiểu nhầm "search" là :id
app.get("/api/courses/search", (req, res) => {
  const keyword = (req.query.name || "").trim().toLowerCase();

  if (!keyword) {
    return res.status(400).json({
      message: "Vui lòng cung cấp từ khóa tìm kiếm qua tham số ?name=...",
    });
  }

  const matchedCourses = courses.filter((course) =>
    course.courseName.toLowerCase().includes(keyword)
  );

  if (matchedCourses.length === 0) {
    return res.status(404).json({
      message: `Không tìm thấy khóa học nào phù hợp với từ khóa "${req.query.name}".`,
      data: [],
    });
  }

  return res.status(200).json(matchedCourses);
});

// Chức năng 4: Xem chi tiết khóa học theo mã
app.get("/api/courses/:id", (req, res) => {
  const courseId = Number(req.params.id);

  if (!Number.isInteger(courseId) || courseId <= 0) {
    return res.status(400).json({
      message: "Mã khóa học không hợp lệ.",
    });
  }

  const course = courses.find((item) => item.id === courseId);

  if (!course) {
    return res.status(404).json({
      message: `Không tìm thấy khóa học có mã ${courseId}.`,
    });
  }

  return res.status(200).json(course);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
