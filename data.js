const centerInfo = {
  name: "Trung tâm Đào tạo Tin học Công Nghệ Mới",
  address: "123 Nguyễn Văn Bảo, Phường 4, Quận Gò Vấp, TP. Hồ Chí Minh",
  phone: "028 3894 0390",
  email: "lienhe@trungtamtinhoc.edu.vn",
};

const courses = [
  {
    id: 1,
    courseName: "Lập trình ReactJS từ cơ bản đến nâng cao",
    duration: 48,
    tuition: 4500000,
    description:
      "Khóa học xây dựng giao diện web hiện đại với React, Hooks, React Router và quản lý state.",
    status: true,
  },
  {
    id: 2,
    courseName: "Xây dựng Backend với Node.js và Express",
    duration: 45,
    tuition: 4200000,
    description:
      "Thiết kế RESTful API, xử lý routing, middleware và triển khai ứng dụng Node.js lên cloud.",
    status: true,
  },
  {
    id: 3,
    courseName: "Lập trình Python và Phân tích dữ liệu",
    duration: 60,
    tuition: 5000000,
    description:
      "Nắm vững cú pháp Python, Pandas, NumPy và trực quan hóa dữ liệu thực tế.",
    status: true,
  },
  {
    id: 4,
    courseName: "Thiết kế giao diện Web với HTML, CSS và Tailwind",
    duration: 36,
    tuition: 3200000,
    description:
      "Xây dựng giao diện responsive chuẩn SEO và tối ưu trải nghiệm người dùng.",
    status: false,
  },
  {
    id: 5,
    courseName: "React Native - Lập trình ứng dụng di động đa nền tảng",
    duration: 54,
    tuition: 5500000,
    description:
      "Phát triển ứng dụng iOS và Android bằng JavaScript và React Native.",
    status: true,
  },
  {
    id: 6,
    courseName: "Quản trị cơ sở dữ liệu SQL Server & MongoDB",
    duration: 40,
    tuition: 3800000,
    description:
      "Thiết kế lược đồ cơ sở dữ liệu, tối ưu truy vấn và sao lưu phục hồi dữ liệu.",
    status: false,
  },
];

module.exports = {
  centerInfo,
  courses,
};
