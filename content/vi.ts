import type { SiteContent } from "./types";

const education = [
  {
    period: "10/2019 – 06/2024",
    school: "Đại học Mở Hà Nội",
    detail: "Công nghệ thông tin",
  },
];

export const content: SiteContent = {
  pitch:
    "Backend Developer. Tôi xây API, cơ sở dữ liệu và phần tích hợp cho hệ thống nghiệp vụ cần chạy ổn với dữ liệu lớn.",
  cv: {
    general: {
      role: "general",
      headline: "Backend Developer",
      location: "Hoàng Mai, Hà Nội",
      fit: "Phù hợp: Backend, Java Spring Boot, hệ thống nghiệp vụ và dữ liệu lớn.",
      intro: [
        "Tôi xây các hệ thống backend có thể mở rộng: thiết kế cơ sở dữ liệu, tối ưu hiệu suất và bảo mật ứng dụng.",
        "Mục tiêu là Senior Backend Developer trong 3 năm tới, rồi phát triển thành Solution Architect.",
      ],
      education,
      stats: [
        { value: "10.000+", label: "câu hỏi trong ngân hàng đề Trạng Nguyên STEM" },
        { value: "< 200 ms", label: "thời gian phản hồi API trung bình trên QLTS VietinBank" },
        { value: "8", label: "module tài sản bảo đảm bàn giao đúng tiến độ" },
        { value: "13", label: "người trong đội dự án STEM" },
      ],
      jobs: [
        {
          period: "10/2024 – 08/2025",
          org: "Trạng Nguyên STEM",
          title: "Backend Developer",
          summary:
            "Hệ thống giáo dục STEM: khung chương trình, ngân hàng câu hỏi, thi online realtime và chấm điểm tự động. Đội 13 người.",
          points: [
            "Xây API quản lý khung chương trình, kỳ thi, kỳ luyện, ca thi và kết quả thí sinh.",
            "Chấm điểm tự động theo ma trận đa chiều, có cơ chế bảo vệ điểm.",
            "Tính thứ hạng, xếp loại, rồi tạo giấy khen và chứng nhận.",
            "Redis cache và index cho truy vấn. Middleware nhận ngôn ngữ từ header của request.",
            "Microservices và Domain-Driven Design. Spring Security với OAuth 2.0 và JWT.",
            "PostgreSQL, MongoDB, Flyway, Redis, Kafka. API theo REST.",
            "Ngân hàng hơn 10.000 câu hỏi, phân loại theo độ khó, chủ đề và môn. Thi realtime cho hàng nghìn học sinh. Báo cáo học tập theo tuần và theo tháng.",
          ],
        },
        {
          period: "10/2024 – 08/2025",
          org: "VietinBank — QLTS",
          title: "Backend Developer",
          summary:
            "Quản lý và giao dịch tài sản bảo đảm: CMS quản trị và website khách hàng, phê duyệt nhiều cấp, nối Core Banking. Đội 7 người.",
          points: [
            "Module nhà xưởng, tài khoản tại tổ chức tín dụng khác, tài khoản tại VietinBank, bảo lãnh, hàng hóa và kim loại quý, giấy tờ có giá, tin bán khoản nợ.",
            "REST API cho từng loại tài sản, có validation và xử lý lỗi.",
            "Phê duyệt từ cán bộ xử lý tới lãnh đạo phòng rồi lãnh đạo đơn vị, có quản lý trạng thái.",
            "Nhập tài sản theo lô bằng Excel, báo lỗi từng dòng.",
            "Thiết kế schema PostgreSQL, tối ưu query và index cho dữ liệu lớn.",
            "Nối Core Banking để lấy thông tin tài sản, DCRM để lấy thông tin khoản vay, và email server.",
            "Quản lý trả giá: tìm kiếm, lọc, ghi chú và xuất báo cáo. Phân quyền theo vai trò và đơn vị.",
            "Đúng tiến độ 8 module. API trung bình dưới 200 ms. Hỗ trợ số hóa xử lý nợ.",
            "Domain-Driven Design, Spring Boot, Spring Data JPA, Spring Security, Flyway và Redis.",
          ],
        },
        {
          period: "10/2024 – 08/2025",
          org: "Vietnam Defence Expo 2024",
          title: "Backend Developer",
          summary:
            "Website quản lý nội dung và đăng ký tham quan triển lãm quốc phòng quốc tế. Gồm CMS và website khách. Đội 6 người.",
          points: [
            "Đăng ký tham quan đủ trường nghiệp vụ.",
            "Quản lý và in thẻ tham quan có mã QR. Quản lý khách VIP và đăng ký gian hàng.",
            "Đồng bộ dữ liệu với Viettel qua REST API.",
            "Scheduled job cho đồng bộ dữ liệu và gửi email, chạy ổn định 24/7.",
            "Đủ nghiệp vụ cho người quản trị và người dùng. Giao diện responsive. Hỗ trợ đa ngôn ngữ.",
            ".NET Framework, ASP.NET Web Forms, SharePoint 2013/2016, MS SQL, SharePoint Lists, MailKit và HttpClient.",
          ],
        },
      ],
      projects: [
        {
          name: "Trạng Nguyên STEM",
          summary: "Ngân hàng 10.000+ câu hỏi, thi realtime và chấm điểm theo ma trận.",
          tags: ["Spring Boot", "PostgreSQL", "Redis"],
          status: "10/2024 – 08/2025",
          kind: "project",
          slug: "trang-nguyen-stem",
        },
        {
          name: "QLTS VietinBank",
          summary: "Tám module tài sản bảo đảm, phê duyệt nhiều cấp, API dưới 200 ms.",
          tags: ["Spring Boot", "PostgreSQL"],
          status: "10/2024 – 08/2025",
          kind: "project",
          slug: "qlts-vietinbank",
        },
        {
          name: "Defence Expo 2024",
          summary: "Đăng ký tham quan, thẻ QR và đồng bộ dữ liệu với Viettel.",
          tags: [".NET", "SharePoint", "MS SQL"],
          status: "10/2024 – 08/2025",
          kind: "project",
          slug: "defence-expo-2024",
        },
      ],
      skills: [
        {
          title: "Ngôn ngữ",
          items: ["Java", "JavaScript", "TypeScript", "C#"],
        },
        {
          title: "Framework",
          items: [
            "Spring Boot",
            "Hibernate",
            "Spring Security",
            "NestJS",
            ".NET Core",
            "Next.js",
            "Angular",
            "Vue.js",
          ],
        },
        {
          title: "Giao diện",
          items: ["HTML", "CSS", "Tailwind CSS", "Bootstrap"],
        },
        {
          title: "Dữ liệu",
          items: ["PostgreSQL", "MySQL", "MS SQL", "Oracle", "MongoDB", "Redis"],
        },
        {
          title: "Kiến trúc",
          items: ["Microservices", "REST", "Event-driven", "Clean Architecture", "Domain-Driven Design"],
        },
        {
          title: "Công cụ",
          items: ["Git", "GitLab", "GitHub", "Jira", "Trello"],
        },
      ],
      languages: [{ name: "Tiếng Việt", detail: "bản ngữ" }],
    },
    integration: {
      role: "integration",
      headline: "Backend Developer — tích hợp hệ thống",
      location: "Hoàng Mai, Hà Nội",
      fit: "Phù hợp: nối hệ thống ngân hàng, API đối tác, đồng bộ dữ liệu và gửi mail.",
      intro: [
        "Phần việc tôi giữ ở các dự án là chỗ hệ thống phải nói chuyện với hệ thống khác: Core Banking, hồ sơ khoản vay, cổng đối tác và máy chủ mail.",
        "API có validation, lỗi được trả rõ, và job chạy nền để đồng bộ không phụ thuộc vào người bấm tay.",
      ],
      education,
      stats: [
        { value: "3", label: "hệ thống ngoài đã nối: Core Banking, DCRM, Viettel" },
        { value: "24/7", label: "đồng bộ dữ liệu và gửi mail ở Defence Expo" },
        { value: "< 200 ms", label: "thời gian phản hồi API trung bình trên QLTS" },
        { value: "QR", label: "thẻ tham quan in được sau khi đăng ký" },
      ],
      jobs: [
        {
          period: "10/2024 – 08/2025",
          org: "VietinBank — QLTS",
          title: "Backend Developer",
          summary: "Luồng phê duyệt nhiều cấp và các cổng lấy dữ liệu tài sản, khoản vay.",
          points: [
            "Nối Core Banking để lấy thông tin tài sản, DCRM để lấy thông tin khoản vay, và email server.",
            "Phê duyệt đi cán bộ xử lý → lãnh đạo phòng → lãnh đạo đơn vị, có quản lý trạng thái.",
            "Nhập tài sản theo lô từ Excel, kèm validation và báo lỗi từng dòng.",
            "Phân quyền theo vai trò và đơn vị. Khách trả giá được tìm, lọc, ghi chú và xuất báo cáo.",
          ],
        },
        {
          period: "10/2024 – 08/2025",
          org: "Vietnam Defence Expo 2024",
          title: "Backend Developer",
          summary: "Đăng ký tham quan, thẻ QR và đồng bộ với Viettel. Đội 6 người.",
          points: [
            "Đăng ký tham quan đủ trường nghiệp vụ. Quản lý khách VIP và đăng ký gian hàng.",
            "In thẻ tham quan có mã QR.",
            "Đồng bộ dữ liệu với Viettel bằng REST API.",
            "Scheduled job đồng bộ dữ liệu và gửi email, chạy ổn định 24/7.",
          ],
        },
        {
          period: "10/2024 – 08/2025",
          org: "Trạng Nguyên STEM",
          title: "Backend Developer",
          summary: "Thi realtime, chấm điểm và báo cáo cho hàng nghìn học sinh.",
          points: [
            "Cache Redis và index để truy vấn ngân hàng câu hỏi chịu được tải.",
            "Middleware chọn ngôn ngữ từ header của request.",
            "Chấm điểm theo ma trận và bảo vệ điểm số.",
          ],
        },
      ],
      projects: [
        {
          name: "QLTS VietinBank",
          summary: "Core Banking, DCRM, email server và phê duyệt ba cấp.",
          tags: ["Spring Boot", "PostgreSQL", "Redis"],
          status: "10/2024 – 08/2025",
          kind: "project",
          slug: "qlts-vietinbank",
        },
        {
          name: "Defence Expo 2024",
          summary: "REST sang Viettel, job đồng bộ và gửi mail.",
          tags: [".NET", "SharePoint"],
          status: "10/2024 – 08/2025",
          kind: "project",
          slug: "defence-expo-2024",
        },
        {
          name: "Trạng Nguyên STEM",
          summary: "Cache, đa ngôn ngữ và chấm điểm theo ma trận.",
          tags: ["Redis", "Kafka"],
          status: "10/2024 – 08/2025",
          kind: "project",
          slug: "trang-nguyen-stem",
        },
      ],
      skills: [
        {
          title: "Tích hợp",
          items: ["REST API", "HttpClient", "Scheduled job", "MailKit", "OAuth 2.0 / JWT"],
        },
        {
          title: ".NET",
          items: [".NET Framework", "ASP.NET Web Forms", "SharePoint 2013/2016", "MS SQL"],
        },
        {
          title: "Java",
          items: ["Spring Boot", "Spring Security", "Spring Data JPA", "Flyway"],
        },
        {
          title: "Dữ liệu trao đổi",
          items: ["PostgreSQL", "Redis", "Excel import", "Kafka"],
        },
      ],
      languages: [{ name: "Tiếng Việt", detail: "bản ngữ" }],
    },
  },
  projects: [
    {
      slug: "trang-nguyen-stem",
      title: "Trạng Nguyên STEM",
      summary:
        "Hệ thống giáo dục STEM: khung chương trình, ngân hàng câu hỏi, thi online realtime, chấm điểm và báo cáo năng lực.",
      status: "10/2024 – 08/2025",
      tags: ["Java", "Spring Boot", "PostgreSQL", "MongoDB", "Redis", "Kafka"],
      body: [
        "Tôi làm Backend trong đội 13 người. Hệ thống quản lý chương trình, ngân hàng hơn 10.000 câu hỏi, thi online realtime, chấm điểm tự động theo ma trận đa chiều, đánh giá năng lực học sinh và báo cáo. Có đa ngôn ngữ và công thức toán.",
        "Phần tôi giữ: API khung chương trình, kỳ thi, kỳ luyện, ca thi và kết quả thí sinh. Chấm điểm theo ma trận có bảo vệ điểm. Tính thứ hạng, xếp loại, tạo giấy khen và chứng nhận. Redis cache, index cho truy vấn, và middleware đọc ngôn ngữ từ header.",
        "Kết quả ghi trong hồ sơ: ngân hàng câu hỏi phân loại theo độ khó, chủ đề và môn. Chấm điểm tự động xử lý phiên thi realtime cho hàng nghìn học sinh. Báo cáo học tập theo tuần và theo tháng.",
        "Kiến trúc microservices và Domain-Driven Design. Spring Security với OAuth 2.0 và JWT. PostgreSQL, MongoDB, Flyway. Kafka cho messaging.",
      ],
    },
    {
      slug: "qlts-vietinbank",
      title: "QLTS VietinBank",
      summary:
        "Quản lý và giao dịch tài sản bảo đảm cho VietinBank, gồm CMS quản trị và website khách hàng.",
      status: "10/2024 – 08/2025",
      tags: ["Spring Boot", "PostgreSQL", "Redis", "Flyway"],
      body: [
        "Tôi làm Backend trong đội 7 người. Hệ thống hỗ trợ nhiều loại tài sản, phê duyệt nhiều cấp, và nối Core Banking.",
        "Module tôi làm: nhà xưởng, tài khoản tại tổ chức tín dụng khác, tài khoản tại VietinBank, bảo lãnh, hàng hóa và kim loại quý, giấy tờ có giá, tin bán khoản nợ. Mỗi loại có REST API cho tạo, đọc, sửa, xóa, kèm validation và xử lý lỗi.",
        "Phê duyệt đi từ cán bộ xử lý tới lãnh đạo phòng rồi lãnh đạo đơn vị. Nhập tài sản theo lô bằng Excel. Schema PostgreSQL được thiết kế và đánh index cho dữ liệu lớn.",
        "Tích hợp Core Banking để lấy thông tin tài sản, DCRM để lấy thông tin khoản vay, và email server. Có tìm kiếm, lọc, ghi chú và xuất báo cáo cho thông tin trả giá. Phân quyền theo vai trò và đơn vị.",
        "Tám module xong đúng tiến độ. API có thời gian phản hồi trung bình dưới 200 ms trên dữ liệu lớn. Hệ thống phục vụ quy trình xử lý số hóa nợ của VietinBank.",
      ],
    },
    {
      slug: "defence-expo-2024",
      title: "Vietnam Defence Expo 2024",
      summary:
        "Website quản lý nội dung và đăng ký tham quan triển lãm quốc phòng quốc tế Việt Nam 2024.",
      status: "10/2024 – 08/2025",
      tags: [".NET", "SharePoint", "MS SQL"],
      body: [
        "Tôi làm Backend trong đội 6 người. Hệ thống gồm CMS quản trị và website cho người tham dự.",
        "Tôi làm đăng ký tham quan, quản lý và in thẻ có mã QR, quản lý khách VIP, quản lý đăng ký gian hàng.",
        "Dữ liệu đồng bộ với hệ thống Viettel qua REST API. Scheduled job lo đồng bộ và gửi email.",
        "Chức năng cho quản trị và cho người dùng đủ nghiệp vụ đã chốt. In thẻ QR dùng được. Giao diện responsive. Đồng bộ và gửi mail chạy 24/7. Site có nhiều ngôn ngữ.",
        "Nền kỹ thuật: .NET Framework, ASP.NET Web Forms, SharePoint 2013/2016, MS SQL, SharePoint Lists và Document Library, MailKit, Newtonsoft.Json, HttpClient.",
      ],
    },
  ],
  products: [
    {
      slug: "trang-nguyen-stem",
      title: "Trạng Nguyên STEM",
      summary: "Thi online, ngân hàng câu hỏi và báo cáo năng lực cho chương trình STEM.",
      status: "Đã bàn giao",
      tags: ["Microservices", "Kafka", "Redis"],
      body: [
        "Một hệ thống cho nhà trường: chương trình học, đề thi, ca thi và kết quả nằm trên cùng bộ API.",
        "Câu hỏi được tách theo môn, chủ đề và độ khó. Phiên thi chạy realtime. Điểm ra từ ma trận nhiều chiều, không chấm tay từng bài.",
        "Báo cáo theo tuần và theo tháng. Ngôn ngữ của request được đọc từ header.",
      ],
    },
    {
      slug: "qlts-vietinbank",
      title: "QLTS VietinBank",
      summary: "Sổ tài sản bảo đảm, phê duyệt và cổng cho khách xem giao dịch.",
      status: "Đã bàn giao",
      tags: ["DDD", "PostgreSQL", "Redis"],
      body: [
        "CMS cho cán bộ ngân hàng và website cho khách. Mỗi loại tài sản một module, dùng chung cách phê duyệt.",
        "Trạng thái đi qua ba cấp. File Excel dùng khi cần thêm nhiều tài sản một lúc.",
        "Số liệu tài sản và khoản vay lấy từ hệ thống ngân hàng sẵn có, không nhập lại bằng tay.",
      ],
    },
    {
      slug: "defence-expo-2024",
      title: "Defence Expo 2024",
      summary: "Đăng ký tham quan, thẻ QR và gian hàng cho triển lãm quốc phòng.",
      status: "Đã bàn giao",
      tags: ["SharePoint", "QR", "Đa ngôn ngữ"],
      body: [
        "Khách đăng ký trên web. Ban tổ chức quản lý hồ sơ, in thẻ và theo khách VIP trong CMS.",
        "Mã QR trên thẻ gắn với hồ sơ đăng ký. Gian hàng có luồng đăng ký riêng.",
        "Dữ liệu triển lãm được đồng bộ với Viettel bằng job, không phụ thuộc vào thao tác tay mỗi lần đổi.",
      ],
    },
  ],
  posts: [],
  services: [
    {
      title: "API và nghiệp vụ backend",
      summary: "REST API cho tạo, đọc, sửa, xóa, có validation và lỗi trả rõ từng trường hợp.",
      points: [
        "Spring Boot hoặc .NET, tùy hệ thống đang chạy.",
        "Phân quyền theo vai trò, và theo đơn vị khi nghiệp vụ cần.",
        "OAuth 2.0 và JWT khi hệ thống cần đăng nhập tập trung.",
      ],
    },
    {
      title: "Dữ liệu và hiệu năng",
      summary: "Schema, migration, index và cache cho truy vấn trên dữ liệu lớn.",
      points: [
        "PostgreSQL, MS SQL hoặc MongoDB tùy bài toán.",
        "Flyway cho thay đổi schema.",
        "Redis cho những đọc lặp lại.",
      ],
    },
    {
      title: "Nối hệ thống bên ngoài",
      summary: "Lấy dữ liệu từ hệ thống có sẵn và đẩy việc lặp vào job.",
      points: [
        "REST sang đối tác, có xử lý lỗi.",
        "Import Excel khi cần nhập theo lô.",
        "Scheduled job cho đồng bộ và gửi mail.",
      ],
    },
  ],
  reviews: [],
  legal: {
    privacy: {
      title: "Chính sách bảo mật",
      paragraphs: [
        "Site này giới thiệu hồ sơ của Nguyễn Văn Linh. Form liên hệ gửi tên, email và nội dung bạn nhập.",
        "Tin chỉ được chuyển khi máy chủ mail đã được cấu hình. Site không tạo tài khoản khách.",
        "Cookie NEXT_LOCALE lưu lựa chọn tiếng Việt hoặc tiếng Anh.",
        "Để hỏi về một tin đã gửi, viết tới Linhthai130100@gmail.com.",
      ],
    },
    terms: {
      title: "Điều khoản",
      paragraphs: [
        "Các trang dự án mô tả việc Nguyễn Văn Linh đã làm trong Trạng Nguyên STEM, QLTS VietinBank và Vietnam Defence Expo 2024.",
        "Tên hệ thống và khách hàng được ghi vì nằm trong hồ sơ dự án. Chi tiết mật của từng hệ thống không được đưa lên đây.",
        "Bạn được xem các trang công khai. Việc dùng lại nguyên văn phần mô tả dự án cho một hồ sơ khác cần sự đồng ý của người đứng tên.",
      ],
    },
    refund: {
      title: "Hoàn tiền và bảo hành",
      paragraphs: [
        "Website này là hồ sơ nghề nghiệp. Không có sản phẩm nào đang được bán trên site.",
        "Điều khoản hoàn tiền của một hợp đồng làm việc sẽ nằm trong báo giá của hợp đồng đó, không nằm ở trang này.",
      ],
    },
    seller: {
      title: "Thông tin liên hệ",
      paragraphs: [
        "Nguyễn Văn Linh. Backend Developer.",
        "Email: Linhthai130100@gmail.com. Điện thoại: 0966 351 634.",
        "Địa chỉ ghi trong hồ sơ: 87B Ngõ 337 Phường Định Công, Hoàng Mai, Hà Nội.",
        "Facebook: https://www.facebook.com/linhnv.130100/",
      ],
    },
  },
};
