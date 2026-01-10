
export interface Session {
  number: number;
  title: string;
  content: string;
}

export interface Level {
  id: string;
  name: string;
  sessions: Session[];
}

export interface Subject {
  id: string;
  name: string;
  levels: Level[];
}

export const MINDX_CURRICULUM: Subject[] = [
  {
    id: "web",
    name: "Lập trình Web (JS)",
    levels: [
      {
        id: "basic",
        name: "Cơ bản (JSB)",
        sessions: [
          { number: 1, title: "Website hoạt động như thế nào", content: "• Tìm hiểu về các tiêu chuẩn, khái niệm website: W3C, URL và HTTPS\n• Giới thiệu về HTML5 và cú pháp, các dạng thẻ\n• Làm quen với IDE Visual Studio Code\n• Tạo trang web hiển thị nội dung đơn giản" },
          { number: 2, title: "HTML BẬC TRUNG & WEB NHIỀU TRANG", content: "• Tìm hiểu về thẻ danh sách, thẻ đường dẫn và hình ảnh\n• Căn chỉnh Thụt lề & Khái niệm thẻ lồng nhau\n• Khái niệm website, webpage và mối quan hệ\n• Thực hành xây dựng Project Portfolio Website" },
          { number: 3, title: "TRANG TRÍ CHO WEBSITE NHƯ THẾ NÀO", content: "• Giới thiệu về CSS và các thuộc tính cơ bản\n• Tìm hiểu về CSS Selectors để chọn phần tử HTML cụ thể\n• Sử dụng Inspecting CSS tùy chỉnh giao diện tại trình duyệt\n• Tìm hiểu về CSS Box Model\n• Thực hành xây dựng dự án MindX Page" },
          { number: 4, title: "CSS BẬC TRUNG", content: "• Độ ưu tiên và tính kế thừa trong CSS\n• Giới thiệu về CSS Positioning giúp định vị các phần tử trên trang web\n• Thực hành dự án The Flag" },
          { number: 5, title: "CSS NÂNG CAO & CHECKPOINT 1", content: "• CSS display\n• Giới thiệu Responsive website & cú pháp media queries\n• Flexbox và các thuộc tính đi kèm\n• Kiểm tra checkpoint 1" },
          { number: 6, title: "BOOTSTRAP & WEB DESIGN (P1)", content: "• Tìm hiểu khái niệm framework\n• Giới thiệu về framework CSS Bootstrap và cách sử dụng\n• Giới thiệu về khái niệm Web Design & Color Theory\n• Giới thiệu dự án Dog Lover (p1)" },
          { number: 7, title: "BOOTSTRAP & WEB DESIGN (P2)", content: "• Giới thiệu về Typography và cách chọn Font chữ\n• Quy tắc phân cấp trong báo cục: Kích thước, vị trí & màu sắc\n• Quản lý 'ATTENTION' với thiết kế giao diện người dùng (UI) hiệu quả\n• Thực hành xây dựng website: Dog Lover (p2)" },
          { number: 8, title: "THU THẬP DỮ LIỆU NGƯỜI DÙNG", content: "• Giới thiệu về thẻ Form và các thuộc tính, phương thức đi kèm\n• Các dạng điều khiển nhập liệu với thẻ input\n• Tạo một mẫu đăng nhập đơn giản\n• Tạo biểu mẫu thanh toán trên Marketplace" },
          { number: 9, title: "KHÁM PHÁ Ý TƯỞNG LẬP TRÌNH & CHECKPOINT 2", content: "• Sơ lược về AI và ứng dụng trong lập trình\n• Giới thiệu các AI phổ biến hỗ trợ web developer\n• Lên ý tưởng dự án website cuối khóa\n• Thực hành làm bài checkpoint 2" },
          { number: 10, title: "XÂY DỰNG SẢN PHẨM CUỐI KHÓA (P1)", content: "• Kiểm tra tiến độ dự án cá nhân\n• Xây dựng dự án cuối khóa theo timeline đặt ra" },
          { number: 11, title: "XÂY DỰNG SẢN PHẨM CUỐI KHÓA (P2)", content: "• Kiểm tra tiến độ sản phẩm cuối khóa\n• Thực hành xây dựng giao diện phần mềm" },
          { number: 12, title: "XÂY DỰNG SẢN PHẨM CUỐI KHÓA (P3)", content: "• Kiểm tra tiến độ sản phẩm cuối khóa\n• Thực hành xây dựng giao diện phần mềm" },
          { number: 13, title: "NGHIỆM THU SẢN PHẨM", content: "• Nghiệm thu sản phẩm web và deploy cơ bản\n• Hoàn thiện và kiểm duyệt slide\n• Thuyết trình thử" },
          { number: 14, title: "THUYẾT TRÌNH CUỐI KHÓA", content: "• Thực hiện thuyết trình và giới thiệu sản phẩm cá nhân" }
        ]
      },
      {
        id: "advance",
        name: "Nâng cao (JSA)",
        sessions: [
          { number: 1, title: "HỆ THỐNG LƯỚI TRONG THIẾT KẾ GIAO DIỆN", content: "• Ôn tập kiến thức\n• Giới thiệu về display Grid\n• Tìm hiểu về Grid Sizing và Grid Placement\n• Thực hành xây dựng dự án Mondrian-Style Painting" },
          { number: 2, title: "SỨC MẠNH CỦA NGÔN NGỮ LẬP TRÌNH JAVASCRIPT", content: "• Tìm hiểu về Javascript: Nguồn gốc, công dụng\n• Javascript Variables và quy tắc đặt tên\n• Javascript Data Types\n• Thử thách thay đổi cách viết hoa trong văn bản" },
          { number: 3, title: "TOÁN TỬ, CÂU ĐIỀU KIỆN & VÒNG LẶP", content: "• Tìm hiểu về toán tử trong Javascript\n• Giới thiệu về câu điều kiện\n• Tìm hiểu về vòng lặp\n• Thực hành với bài toán thực tế" },
          { number: 4, title: "ARRAY, OBJECT & DOM", content: "• Tìm hiểu về danh sách và đối tượng trong Javascript\n• CRUD với danh sách và đối tượng\n• Tìm hiểu về DOM trong lập trình web" },
          { number: 5, title: "HÀM & CHECKPOINT 1", content: "• Tìm hiểu về hàm và ứng dụng\n• Áp dụng thu thập dữ liệu người dùng qua HTML Form\n• Giới thiệu kho lưu trữ dữ liệu cục bộ Local Storage\n• Thực hành làm bài kiểm tra checkpoint 1" },
          { number: 6, title: "MINDX CINEMA (PHẦN 1)", content: "• Giới thiệu git/github và các thao tác cơ bản\n• Tìm hiểu về github page & deploy dự án\n• Giới thiệu dự án MindX Cinema và tính Real World của dự án\n• Thực hành lập trình giao diện: Register/ Login, Home page" },
          { number: 7, title: "MINDX CINEMA (PHẦN 2)", content: "• Tìm hiểu về API và các cú pháp đi kèm\n• Thực hành lập trình Page chi tiết phim: Search Page & News Page\n• Movie controller: Giới thiệu dự án MindX Cinema và tính Real World của dự án" },
          { number: 8, title: "MINDX CINEMA (PHẦN 3)", content: "• Soát lỗi người dùng nhập dữ liệu\n• Responsive website\n• Comment/rating phim\n• Deploy dự án lên Internet" },
          { number: 9, title: "KHÁM PHÁ Ý TƯỞNG LẬP TRÌNH & CHECKPOINT 2", content: "• Sơ lược về AI và ứng dụng trong lập trình\n• Giới thiệu các AI phổ biến hỗ trợ web developer\n• Lên ý tưởng dự án website cuối khóa\n• Thực hành làm bài checkpoint 2" },
          { number: 10, title: "THỰC HÀNH XÂY DỰNG SẢN PHẨM CUỐI KHÓA (PHẦN 1)", content: "• Kiểm tra tiến độ dự án cá nhân\n• Xây dựng dự án cuối khóa theo timeline đặt ra" },
          { number: 11, title: "THỰC HÀNH XÂY DỰNG SẢN PHẨM CUỐI KHÓA (PHẦN 2)", content: "• Kiểm tra tiến độ sản phẩm cuối khóa\n• Thực hành xây dựng giao diện phần mềm" },
          { number: 12, title: "THỰC HÀNH XÂY DỰNG SẢN PHẨM CUỐI KHÓA (PHẦN 3)", content: "• Kiểm tra tiến độ sản phẩm cuối khóa\n• Thực hành xây dựng giao diện phần mềm" },
          { number: 13, title: "NGHIỆM THU SẢN PHẨM", content: "• Nghiệm thu sản phẩm web và deploy cơ bản\n• Hoàn thiện và kiểm duyệt slide\n• Thuyết trình thử" },
          { number: 14, title: "THUYẾT TRÌNH CUỐI KHÓA", content: "• Thuyết trình sản phẩm cuối khóa (SPCK)" }
        ]
      },
      {
        id: "intermediate",
        name: "Trung cấp (JSI)",
        sessions: [
          { number: 1, title: "ÔN TẬP KIẾN THỨC", content: "• Ôn tập kiến thức về HTML, CSS, Javascript\n• Ôn tập kiến thức về API và xử lý request cơ bản\n• Thực hành xây dựng dự án Pokemon Wiki với xử lý API\n• Giới thiệu mô hình NextGen và tiêu chí đánh giá sản phẩm cuối khóa." },
          { number: 2, title: "JAVASCRIPT CHUYÊN SÂU VÀ HƠN THẾ NỮA", content: "• Giới thiệu ES6 và ứng dụng\n• Tìm hiểu về Array method: map, filter, find\n• Thực hành với bài toán xử lý dữ liệu điểm trường học" },
          { number: 3, title: "FIREBASE VÀ THIẾT LẬP MÁY CHỦ", content: "• Ôn tập về client/server\n• Tìm hiểu về firebase và kết nối với dự án website\n• Giới thiệu dự án Coffe management" },
          { number: 4, title: "FIREBASE VÀ XÁC THỰC NGƯỜI DÙNG", content: "• Hoàn thiện giao diện login/Register Coffe management\n• Giới thiệu các phương thức authentication trên firebase\n• Thực hành lập trình tính năng soát lỗi và xác thực người dùng\n• Thiết kế nút đăng xuất và lập trình tính năng SignOut" },
          { number: 5, title: "FIREBASE VÀ CƠ SỞ DỮ LIỆU TRỰC TUYẾN", content: "• Giới thiệu về hệ cơ sở dữ liệu và tầm quan trọng trong lập trình\n• Tìm hiểu về Firebase Firestore và kết nối với dự án web\n• Thực hành lập trình CRUD order với Coffe management\n• Deploy dự án Firebase\n• Thực hành làm bài kiểm tra checkpoint 1" },
          { number: 6, title: "LÊN Ý TƯỞNG VÀ MÔ HÌNH PHÁT TRIỂN", content: "• Sử dụng Al microsoft copilot để tìm kiếm các ý tưởng và mô tả dự án theo chủ đề\n• Giới thiệu mô hình quản lý dự án Waterfall kèm ứng dụng\n• Xây dựng bảng quản lý tiến độ dự án dựa trên mô hình Waterfall" },
          { number: 7, title: "THIẾT KẾ GIAO DIỆN WEBSITE (PHẦN 1)", content: "• Sử dụng Al để tìm kiếm các template bố cục phù hợp với mô tả dự án\n• Sử dụng Al Color Hunt, Colour Combination cho phép tạo và kiểm tra sự kết hợp màu sắc\n• Thực hành lập trình các giao diện được liệt kê trong bảng quản lý tiến độ\n• Xây dựng tối thiểu 30% UI website" },
          { number: 8, title: "THIẾT KẾ GIAO DIỆN WEBSITE (PHẦN 2)", content: "• Thực hành lập trình các giao diện được liệt kê trong bảng quản lý tiến độ\n• Tìm hiểu về AI Canva image generate giúp tạo hình ảnh với từ khóa đầu vào\n• Xây dựng tối thiểu 60% UI website" },
          { number: 9, title: "THIẾT KẾ GIAO DIỆN WEBSITE (PHẦN 3)", content: "• Đánh giá tiến độ dự án\n• Hoàn thành tối thiểu 80% giao diện website theo mô tả trong bảng quản lý tiến độ\n• Hoàn thành xử lý Router chuyển trang" },
          { number: 10, title: "XÂY DỰNG TÍNH NĂNG WEBSITE (PHẦN 1)", content: "• Đóng gói giao diện website và tiến hành responsive\n• Kết nối dự án với firebase cá nhân\n• Thiết lập kết nối xác thực người dùng và database\n• Thiết lập google analytics phân tích trải nghiệm khách hàng trong dự án\n• Thực hành lập trình tính năng xác thực người dùng\n• Hoàn thành tối thiểu 30% tính năng dự án web" },
          { number: 11, title: "XÂY DỰNG TÍNH NĂNG WEBSITE (PHẦN 2)", content: "• Hướng dẫn sử dụng Al microsoft copilot xây dựng các hàm xử lý tính năng trong dự án\n• Hướng dẫn tích hợp Al Chatbot và xử lý lỗi phát sinh (Phần 1)\n• Thực hành lập trình các tính năng phù hợp theo mô tả trong bảng quản lý tiến độ\n• Hoàn thành tối thiểu 60% tính năng dự án web" },
          { number: 12, title: "XÂY DỰNG TÍNH NĂNG WEBSITE (PHẦN 3)", content: "• Thực hành lập trình các tính năng phù hợp theo mô tả trong bảng quản lý tiến độ\n• Hoàn thành tối thiểu 90% tính năng dự án\n• Hướng dẫn tích hợp Al Chatbot và xử lý lỗi phát sinh (Phần 2)\n• Hướng dẫn deploy dự án Firebase lên Internet\n• Giới thiệu Al slide generator hỗ trợ xây dựng slide cuối khóa" },
          { number: 13, title: "NGHIỆM THU SẢN PHẨM", content: "• Nghiệm thu sản phẩm web và deploy cơ bản\n• Hoàn thiện và kiểm duyệt slide\n• Thuyết trình thử" },
          { number: 14, title: "THUYẾT TRÌNH CUỐI KHÓA", content: "• Thuyết trình quá trình làm việc và trình bày kết quả\n• Trả lời câu hỏi và tương tác với khán giả & giám khảo" }
        ]
      }
    ]
  },
  {
    id: "cs",
    name: "Computer Science (CS)",
    levels: [
      {
        id: "basic",
        name: "Cơ bản (CSB)",
        sessions: [
          { number: 1, title: "Chương trình Python cơ bản", content: "• Cú pháp Python cơ bản: Biến, Toán tử, Kiểu dữ liệu cơ bản\n• Cấu trúc xử lý luồng: Biểu thức logic và câu điều kiện, Vòng lặp for/while, break/continue" },
          { number: 2, title: "List, Hàm, Đọc ghi file", content: "• Kiểu dữ liệu: List\n• Hàm\n• Xử lý File\n• Thực hành: Tìm số trung bình (mean), trung vị (median), yếu vị (mode)" },
          { number: 3, title: "Lập trình hướng đối tượng (Phần 1)", content: "• Giới thiệu lập trình hướng đối tượng (OOP)\n• Giới thiệu 04 tính chất của lập trình hướng đối tượng\n• Tính Đóng gói (Encapsulation)\n• Tính Kế thừa" },
          { number: 4, title: "Lập trình hướng đối tượng (Phần 2)", content: "• Tính Đa hình (Polymorphism)\n• Tính Trừu tượng (Abstraction)" },
          { number: 5, title: "Kiểm tra Checkpoint 1 & Thuật toán", content: "• Kiểm tra kiến thức: Cú pháp Python và lập trình OOP bằng Python\n• Các khái niệm thuật toán, Tính chất đặc trưng của thuật toán\n• Phân tích tính hiệu quả của thuật toán\n• Đánh giá thuật toán bằng độ phức tạp" },
          { number: 6, title: "Thuật toán tìm kiếm", content: "• Bài toán tìm kiếm\n• Tìm kiếm tuần tự (linear search)\n• Tìm kiếm nhị phân (binary search)" },
          { number: 7, title: "Thuật toán sắp xếp", content: "• Bài toán sắp xếp\n• Sắp xếp chèn (insertion sort)\n• Sắp xếp bong bóng (bubble sort)" },
          { number: 8, title: "Thực hành: Lập trình giải quyết vấn đề (Phần 1)", content: "• Thực hành giải quyết một số bài toán sử dụng thuật toán tìm kiếm - sắp xếp phù hợp" },
          { number: 9, title: "Kiểm tra Checkpoint 2", content: "• Kiểm tra kiến thức đánh giá thuật toán, các thuật toán tìm kiếm và sắp xếp" },
          { number: 10, title: "Tập hợp và Ánh xạ", content: "• Cách hoạt động của cấu trúc dữ liệu Set (Tập hợp) và Map (Ánh xạ)\n• Map trong Python: Dictionary\n• Ứng dụng của Set và Map: Game Bingo" },
          { number: 11, title: "Ngăn xếp", content: "• Cách hoạt động của cấu trúc dữ liệu Stack (Ngăn xếp)\n• Các thao tác cơ bản trên Stack\n• Ứng dụng: Giả lập Trình duyệt: Quản lý các thao tác truy cập trang web bằng Stack" },
          { number: 12, title: "Hàng đợi", content: "• Cách hoạt động của cấu trúc dữ liệu Queue (Hàng đợi)\n• Các thao tác cơ bản trên Queue\n• Ứng dụng Âm nhạc: Thêm bài hát, Chạy bài hát trong Hàng đợi, Bỏ qua bài hát" },
          { number: 13, title: "Thực hành: Giải quyết vấn đề (Phần 2)", content: "• Thực hành giải quyết một số bài toán sử dụng thuật toán và cấu trúc dữ liệu phù hợp." },
          { number: 14, title: "Hackathon cuối khóa", content: "• Kiểm tra kiến thức OOP, thuật toán, cấu trúc dữ liệu." }
        ]
      },
      {
        id: "advance",
        name: "Nâng cao (CSA)",
        sessions: [
          { number: 1, title: "LÀM QUEN VỚI DỮ LIỆU", content: "• Khái niệm dữ liệu & Ứng dụng\n• Vòng đời Phân tích dữ liệu\n• Phát biểu vấn đề và Câu hỏi thống kê\n• Thực hành Mini Project 1: Phát biểu vấn đề & Đặt câu hỏi thống kê" },
          { number: 2, title: "THU THẬP DỮ LIÊU", content: "• Dữ liệu Định lượng và Dữ liệu Định tính\n• Thư viện khoa học dữ liệu cho Python: Pandas\n• Giới thiệu Jupyter Notebook & Cài đặt thư viện\n• Thực hành Mini Project 1: Thu thập dữ liệu" },
          { number: 3, title: "ĐỌC VÀ LỌC DỮ LIỆU", content: "• Pandas Series & DataFrame\n• Các hàm thống kê: Mean, Median, Mode\n• Lọc dữ liệu\n• Thực hành Mini Project 1: Đọc và lọc dữ liệu" },
          { number: 4, title: "NHÓM VÀ SẮP XẾP DỮ LIỆU", content: "• Xử lý thiếu dữ liệu, sai kiểu, trùng lặp\n• Biến đổi dữ liệu, Nhóm và sắp xếp dữ liệu\n• Thực hành Mini Project 1: Nhóm và sắp xếp dữ liệu" },
          { number: 5, title: "KIỂM TRA CHECKPOINT 1", content: "• Kiểm tra Checkpoint 1\n• Thuyết trình Mini Project 1" },
          { number: 6, title: "TRỰC QUAN HÓA - KỂ CÂU CHUYỆN DỮ LIỆU", content: "• Giới thiệu matplotlib\n• Các kiểu trực quan hoá: Line, Bar, Histogram, Scatter, Boxplot\n• Thực hành Mini Project 1: Trực quan hóa - kể câu chuyện dữ liệu" },
          { number: 7, title: "PHÂN TÍCH DỰ ĐOÁN", content: "• Mô hình Tuyến tính (Linear regression)\n• Các bước huấn luyện mô hình, thư viện sklearn\n• Thực hành lập trình và huấn luyện Mô hình tuyến tính" },
          { number: 8, title: "PHÂN TÍCH DỰ ĐOÁN ĐA BIẾN", content: "• Huấn luyện và Đánh giá (Training vs Testing)\n• Mô hình Tuyến tính Đa biến (Multivariable Linear Regression)\n• Thực hành lập trình dự đoán năng lực học sinh" },
          { number: 9, title: "KIỂM TRA CHECKPOINT 2", content: "• Kiểm tra kiến thức Mô hình dự đoán Đơn biến và Đa biến\n• Kiểm tra kiến thức câu chuyện dữ liệu" },
          { number: 10, title: "THỰC HÀNH XÂY DỰNG DỰ ÁN CUỐI KHOÁ", content: "• Lên ý tưởng và lập kế hoạch dự án\n• Thư viện streamlit xây dựng ứng dụng\n• Xây dựng dự án: Đặt vấn đề và câu hỏi thống kê" },
          { number: 11, title: "THỰC HÀNH XÂY DỰNG DỰ ÁN CUỐI KHÓA (P2)", content: "• Xây dựng dự án cuối khóa: Thu thập và phân tích dữ liệu" },
          { number: 12, title: "THỰC HÀNH XÂY DỰNG DỰ ÁN CUỐI KHÓA (P3)", content: "• Xây dựng dự án cuối khóa: Xây dựng mô hình và trực quan hóa dữ liệu" },
          { number: 13, title: "THỰC HÀNH XÂY DỰNG DỰ ÁN CUỐI KHÓA (P4)", content: "• Câu chuyện cho dự án cuối khoá\n• Xây dựng bài thuyết trình" },
          { number: 14, title: "THUYẾT TRÌNH DỰ ÁN CUỐI KHÓA", content: "• Thuyết trình quá trình làm việc và trình bày kết quả\n• Trả lời câu hỏi và tương tác với khán giả" }
        ]
      },
      {
        id: "intermediate",
        name: "Trung cấp (CSI)",
        sessions: [
          { number: 1, title: "THẾ GIỚI AI", content: "• Giới thiệu sản phẩm đầu ra của level Intensive\n• Các khái niệm về AI & Ảnh hưởng của AI trong đời sống và xã hội\n• AI được huấn luyện như thế nào: Làm quen với Mạng Neuron" },
          { number: 2, title: "HUẤN LUYỆN ĐÔI MẮT MÁY TÍNH", content: "• Tạo mạng neuron với framework Keras\n• Thực hành: Mô hình chuyển đối độ F sang độ C\n• Mạng neuron tích chập (Convolutional Neural Network)\n• Thực hành: Phân loại chữ số viết tay với tập dữ liệu MNIST" },
          { number: 3, title: "MINI PROJECT: PHÂN LOẠI HÌNH ẢNH (PHẦN 1)", content: "• Các bài toán chính trong lính vực thị giác máy tính\n• Bài toán phân loại hình ảnh & Tìm hiểu kiến trúc phân loại\n• Huấn luyện mô hình phân loại: Chuẩn bị dữ liệu và huấn luyện mô hình (Keras API)" },
          { number: 4, title: "MINI PROJECT: PHÂN LOẠI HÌNH ẢNH (PHẦN 2)", content: "• Thực hành: Xây dựng ứng dụng phân loại chữ cái thủ ngữ\n• Phân tích luồng sử dụng ứng dụng\n• Xây dựng giao diện cho ứng dụng bằng Streamlit" },
          { number: 5, title: "KIỂM TRA CHECKPOINT 1", content: "• Kiểm tra Checkpoint 1\n• Hoàn thiện Mini Project: Phân loại chữ cái thủ ngữ" },
          { number: 6, title: "NÓI CHUYỆN CÙNG MÁY TÍNH", content: "• Xử lý ngôn ngữ tự nhiên (NLP) là gì?\n• Kỹ thuật Tokenization & Các bước tokenize văn bản bằng Tensorflow\n• Phân tích cảm xúc: Phân tích cảm xúc bình luận" },
          { number: 7, title: "MINI PROJECT: CHATBOT (PHẦN 1)", content: "• Chatbot truyền thống và chatbot AI\n• Mô hình ngôn ngữ lớn (LLM)\n• Thực hành: Xây dựng trợ lý ảo nhà hàng với Google Gemini API" },
          { number: 8, title: "MINI PROJECT: CHATBOT (PHẦN 2)", content: "• Prompt Engineering\n• Thực hành: Phân tích luồng sử dụng và giao diện\n• Xây dựng giao diện cho ứng dụng Chatbot" },
          { number: 9, title: "KIỂM TRA CHECKPOINT 2", content: "• Kiểm tra Checkpoint 2\n• Hoàn thiện Mini Project: Trợ lý ảo nhà hàng" },
          { number: 10, title: "THỰC HÀNH XÂY DỰNG ỨNG DỤNG AI (PHẦN 1)", content: "• Lên ý tưởng dự án cuối khóa\n• Lập kế hoạch phát triển ứng dụng" },
          { number: 11, title: "THỰC HÀNH XÂY DỰNG ỨNG DỤNG AI (PHẦN 2)", content: "• Xây dựng dự án cuối khóa: Thu thập dữ liệu & Huấn luyện mô hình" },
          { number: 12, title: "THỰC HÀNH XÂY DỰNG ỨNG DỤNG AI (PHẦN 3)", content: "• Xây dựng dự án cuối khóa: Hoàn thiện mô hình AI & Xây dựng giao diện" },
          { number: 13, title: "THỰC HÀNH XÂY DỰNG ỨNG DỤNG AI (PHẦN 4)", content: "• Xây dựng dự án cuối khóa: Hoàn thiện tính năng & Triển khai phần mềm\n• Xây dựng bài thuyết trình" },
          { number: 14, title: "THUYẾT TRÌNH DỰ ÁN CUỐI KHÓA", content: "• Thuyết trình quá trình làm việc và trình bày kết quả\n• Trả lời câu hỏi và tương tác với khán giả" }
        ]
      }
    ]
  },
  {
    id: "python",
    name: "Lập trình Python (PT)",
    levels: [
      {
        id: "basic",
        name: "Cơ bản (PTB)",
        sessions: [
          { number: 1, title: "Thế giới ngôn ngữ máy và xứ Python kỳ diệu", content: "• Ngôn ngữ máy vs Ngôn ngữ lập trình bậc cao\n• Cài đặt môi trường Python & Một số câu lệnh đầu tiên." },
          { number: 2, title: "Sức mạnh của biến và kiểu dữ liệu", content: "• Tìm hiểu biến, từ khoá cơ bản, quy tắc đặt tên\n• Các kiểu dữ liệu & Ép kiểu dữ liệu." },
          { number: 3, title: "Tính toán toán tử", content: "• Toán tử số học, quan hệ, logic\n• Biểu thức logic" },
          { number: 4, title: "Rẽ nhánh bằng câu điều kiện", content: "• Câu điều kiện if - elif - else.\n• Giới thiệu thuật toán & Vẽ sơ đồ khối." },
          { number: 5, title: "Kiểm tra: Biến, Kiểu dữ liệu, Toán tử, Câu điều kiện", content: "• Ôn tập & Kiểm tra: Nhập xuất, xử lý kiểu dữ liệu\n• Kết hợp toán tử tạo biểu thức điều kiện\n• Xây dựng thuật toán & chương trình dựa trên sơ đồ khối." },
          { number: 6, title: "Vòng lặp hữu hạn: Lặp bao nhiêu lần?", content: "• Vòng lặp for với lệnh range()\n• Vòng lặp for lồng nhau.\n• Xây dựng thuật toán và vẽ sơ đồ khối với vòng lặp hữu hạn." },
          { number: 7, title: "Vòng lặp vô hạn: Lặp đến khi nào?", content: "• Vòng lặp while & while lồng nhau.\n• Xây dựng thuật toán và vẽ sơ đồ khối với vòng lặp vô hạn." },
          { number: 8, title: "Lập trình giải quyết vấn đề", content: "• Vận dụng các kiến thức đã học để giải quyết các bài toán thực tế" },
          { number: 9, title: "Kiểm tra: Vòng lặp & Danh sách là gì?", content: "• Kiểm tra kiến thức vòng lặp\n• Định nghĩa và khởi tạo danh sách (List)" },
          { number: 10, title: "Danh sách và hơn thế nữa", content: "• Duyệt phần tử & Thao tác với danh sách (Thêm, xóa, sửa)." },
          { number: 11, title: "Xâu ký tự", content: "• Xâu ký tự, duyệt xâu, cắt chuỗi xâu.\n• Một số lệnh làm việc với xâu ký tự." },
          { number: 12, title: "Hàm: Chia nhỏ công việc", content: "• Định nghĩa hàm, thiết lập hàm không giá trị trả về\n• Truyền tham số và phạm vi của tham số." },
          { number: 13, title: "Hàm với giá trị mang lại", content: "• Thiết lập hàm có giá trị trả về\n• Một số hàm thiết kế sẵn trong Python" },
          { number: 14, title: "Hackathon: Kiểm tra cuối khoá", content: "• Ôn tập tổng hợp kiến thức & Kiểm tra cuối khóa." }
        ]
      },
      {
        id: "advance",
        name: "Nâng cao (PTA)",
        sessions: [
          { number: 1, title: "Ôn tập cú pháp Python", content: "• Tổng hợp và củng cố kiến thức Python đã học." },
          { number: 2, title: "Làm quen với Lớp và Đối tượng", content: "• Lập trình hướng đối tượng (OOP) là gì?\n• Lớp (Class) và Đối tượng (Object)\n• Hướng dẫn khởi tạo lớp và đối tượng." },
          { number: 3, title: "Phương thức và kế thừa", content: "• Phương thức trong lớp, từ khóa self, hàm __init__()\n• Kế thừa và các tính chất của kế thừa." },
          { number: 4, title: "Làm quen với PyQt", content: "• Cài đặt thư viện PyQt và công cụ Qt Designer." },
          { number: 5, title: "Xây dựng thành phần trong giao diện (Checkpoint 1)", content: "• Kiểm tra OOP, Widget cơ bản, Phương thức & Thuộc tính của widget." },
          { number: 6, title: "Tùy chỉnh phong cách giao diện", content: "• Kết nối file UI với Python, tùy chỉnh kiểu dáng trong Qt Designer\n• Thực hành trang đăng nhập & đăng ký." },
          { number: 7, title: "Giao diện và sự kiện", content: "• Lập trình sự kiện PyQt, xử lý sự kiện trang đăng nhập\n• Cửa sổ thông báo." },
          { number: 8, title: "Phân chia bố cục cho giao diện", content: "• Khám phá các kiểu bố cục trong PyQt\n• Áp dụng QT designer để phân chia layout chuyên nghiệp." },
          { number: 9, title: "Kiểm tra kiến thức PyQt (Checkpoint 2)", content: "• Kiểm tra thao tác UI, Widget, Sự kiện\n• Giới thiệu AI tạo giao diện Uizard." },
          { number: 10, title: "Lên ý tưởng phần mềm cuối khóa", content: "• Hướng dẫn lên ý tưởng SPCK, sử dụng Uizard\n• Phân tích và đánh giá ý tưởng." },
          { number: 11, title: "Thực hành xây dựng giao diện (P1)", content: "• Kiểm tra tiến độ dự án cá nhân & thực hành xây dựng phần mềm." },
          { number: 12, title: "Thực hành xây dựng giao diện (P2)", content: "• Kiểm tra tiến độ dự án cá nhân & thực hành xây dựng phần mềm." },
          { number: 13, title: "Thực hành xây dựng tính năng phần mềm", content: "• Hoàn thiện tính năng & tạo bản trình chiếu." },
          { number: 14, title: "Thuyết trình sản phẩm cuối khóa", content: "• Trình bày sản phẩm cuối khóa (SPCK)." }
        ]
      },
      {
        id: "intermediate",
        name: "Trung cấp (PTI)",
        sessions: [
          { number: 1, title: "LÊN Ý TƯỞNG DỰ ÁN CÁ NHÂN", content: "• Giới thiệu level Intensive, khái niệm AI\n• Ảnh hưởng AI trong đời sống & Mạng Neuron" },
          { number: 2, title: "ÔN TẬP LỚP - ĐỐI TƯỢNG - THƯ VIỆN PYQT", content: "• Ôn tập Lớp - Đối tượng và thư viện PyQt." },
          { number: 3, title: "DANH SÁCH ĐỐI TƯỢNG TRONG PYTHON", content: "• Danh sách đối tượng, Duyệt và xử lý phần tử\n• Áp dụng xây dựng danh sách đối tượng dự án cá nhân" },
          { number: 4, title: "QUẢN LÝ DANH SÁCH ĐỐI TƯỢNG", content: "• Ôn tập hàm, xây dựng chương trình quản lý danh sách đối tượng." },
          { number: 5, title: "KIỂM TRA CHECKPOINT 1 & DỮ LIỆU JSON", content: "• Kiểm tra kiến thức quản lý danh sách đối tượng\n• Tìm hiểu kiểu dữ liệu JSON và vai trò dữ liệu." },
          { number: 6, title: "QUẢN LÝ DỮ LIỆU CÙNG JSON", content: "• Đọc ghi file JSON trong chương trình quản lý\n• Áp dụng vào dự án cá nhân." },
          { number: 7, title: "XÂY DỰNG GIAO DIỆN ỨNG DỤNG QUẢN LÝ", content: "• Ôn tập widget, tìm hiểu widget dành cho danh sách\n• Xây dựng giao diện quản lý cho dự án cá nhân." },
          { number: 8, title: "XỬ LÝ SỰ KIỆN VÀ TƯƠNG TÁC GIAO DIỆN", content: "• Sự kiện ảnh hưởng đến dữ liệu JSON\n• Xử lý tương tác giao diện dự án cá nhân." },
          { number: 9, title: "KIỂM TRA CHECKPOINT 2", content: "• Kiểm tra: Đọc ghi JSON, xây dựng giao diện, xử lý sự kiện." },
          { number: 10, title: "XÂY DỰNG TÍNH NĂNG AI", content: "• Text-to-Speech & các tính năng AI khác\n• Hướng dẫn triển khai phần mềm thực tế." },
          { number: 11, title: "THỰC HÀNH: HOÀN CHÍNH GIAO DIỆN", content: "• Kiểm tra tiến độ & Hoàn chỉnh giao diện ứng dụng" },
          { number: 12, title: "THỰC HÀNH: HOÀN CHỈNH CHỨC NĂNG", content: "• Kiểm tra tiến độ & Hoàn chỉnh tính năng ứng dụng" },
          { number: 13, title: "KIỂM THỬ - ĐÓNG GÓI ỨNG DỤNG", content: "• Kiểm thử và sửa lỗi, Đóng gói ứng dụng\n• Tạo bản trình chiếu" },
          { number: 14, title: "THUYẾT TRÌNH DỰ ÁN CÁ NHÂN", content: "• Thuyết trình quá trình làm việc và trình bày kết quả\n• Trả lời câu hỏi và tương tác." }
        ]
      }
    ]
  },
  {
    id: "gamemaker",
    name: "Lập trình GameMaker (G)",
    levels: [
      {
        id: "basic",
        name: "Cơ bản (GB)",
        sessions: [
          { number: 1, title: "Sức mạnh công cụ Gamemaker 2.0", content: "• Trải nghiệm King Fish\n• Khái niệm cơ bản: Sprite, Object, Event, Action, Room, Background\n• Tìm hiểu công cụ Gamemaker." },
          { number: 2, title: "Xây dựng logic game với Alarm", content: "• FPS, tọa độ oxy\n• Giới thiệu Alarm, comment câu lệnh\n• Thực hành trong game King Fish." },
          { number: 3, title: "Điều kiện va chạm, cá lớn ăn cá bé", content: "• Tạo path và alarm sinh cá liên tục\n• Chuyển phòng chơi\n• Biến số & Cấu trúc if-else." },
          { number: 4, title: "Điều kiện tiến hóa, trở thành vua cá", content: "• Lập trình tăng level nhân vật\n• Lập trình âm thanh cho game." },
          { number: 5, title: "Workshop: Dùng AI tạo hình ảnh cho game", content: "• Kiểm tra checkpoint\n• Sử dụng Copilot tạo hình ảnh\n• Tìm hiểu ngành công nghiệp game." },
          { number: 6, title: "Làm chủ bầu trời với animation", content: "• Ôn tập di chuyển, tọa độ hướng\n• Thay đổi hình ảnh nhân vật & Timeline di chuyển nhân vật phụ." },
          { number: 7, title: "Phân chia màn chơi, sải cánh cùng đồng đội", content: "• Chức năng Alarm, Variable\n• Thêm kẻ địch & Ôn tập Path\n• Thêm màn chơi cần thiết." },
          { number: 8, title: "Vượt qua thử thách với thuật toán", content: "• Thêm màn chơi, trí tuệ kẻ thù với Timeline\n• Thêm âm thanh trò chơi." },
          { number: 9, title: "Lên ý tưởng sản phẩm cuối khóa", content: "• Kiểm tra định kỳ lần 2\n• Tiêu chí đánh giá & Tìm kiếm ý tưởng dự án cá nhân." },
          { number: 10, title: "Hoàn thiện sản phẩm cuối khóa (P1)", content: "• Thực hiện lập trình cho dự án cá nhân." },
          { number: 11, title: "Hoàn thiện sản phẩm cuối khóa (P2)", content: "• Thực hiện lập trình cho dự án cá nhân." },
          { number: 12, title: "Hoàn thiện sản phẩm cuối khóa (P3)", content: "• Thực hiện lập trình cho dự án cá nhân." },
          { number: 13, title: "NGHIỆM THU SẢN PHẨM", content: "• Hoàn thiện, đóng gói sản phẩm\n• Thiết kế slide thuyết trình." },
          { number: 14, title: "THUYẾT TRÌNH CUỐI KHÓA", content: "• Thuyết trình giới thiệu dự án cá nhân." }
        ]
      },
      {
        id: "advance",
        name: "Nâng cao (GA)",
        sessions: [
          { number: 1, title: "Ngôn ngữ lập trình GML", content: "• Hiệu ứng Parallax\n• Horizontal speed, Vertical speed\n• Solid object." },
          { number: 2, title: "Mario Run", content: "• Giới thiệu ngôn ngữ GML chuyên sâu\n• Biến môi trường vs Biến tự tạo\n• Trọng lực (Gravity)." },
          { number: 3, title: "Làm quen với GML", content: "• Vị trí gốc (Origin)\n• Hàm instance_create, instance_destroy\n• Từ khóa 'other' trong va chạm." },
          { number: 4, title: "Sound và button", content: "• Alarm trong GML\n• Lập trình kế thừa (Inheritance)\n• Đối tượng toàn cục (Global)\n• Hàm room_goto, audio_play_sound." },
          { number: 5, title: "Workshop: Sử dụng AI tạo cốt truyện game", content: "• Kiểm tra checkpoint\n• Tầm quan trọng cốt truyện\n• Sử dụng công cụ AI xây dựng kịch bản game." },
          { number: 6, title: "Lập trình di chuyển với GML", content: "• Tileset trong Gamemaker\n• Lập trình di chuyển & va chạm trong Step event bằng code GML\n• Các hàm layer_tilemap, keyboard_check, place_meeting." },
          { number: 7, title: "Camera và View Port", content: "• Camera & Viewport\n• Tối giản hóa code bằng kế thừa\n• Lập trình điểm số và thời gian." },
          { number: 8, title: "Hoàn thành game Dangerous Maze", content: "• Khái niệm và cách sử dụng Mảng (Array)\n• Thứ tự index mảng\n• Ôn tập kế thừa nút bấm." },
          { number: 9, title: "Lên ý tưởng sản phẩm cuối khóa", content: "• Kiểm tra checkpoint 2\n• Phân tích tiêu chí & Lên ý tưởng dự án cá nhân." },
          { number: 10, title: "Hoàn thiện sản phẩm cuối khóa (P1)", content: "• Thực hiện lập trình cho dự án." },
          { number: 11, title: "Hoàn thiện sản phẩm cuối khóa (P2)", content: "• Thực hiện lập trình cho dự án." },
          { number: 12, title: "Hoàn thiện sản phẩm cuối khóa (P3)", content: "• Thực hiện lập trình cho dự án." },
          { number: 13, title: "NGHIỆM THU SẢN PHẨM", content: "• Đóng gói sản phẩm & Thiết kế slide." },
          { number: 14, title: "THUYẾT TRÌNH CUỐI KHÓA", content: "• Thuyết trình giới thiệu dự án." }
        ]
      },
      {
        id: "intermediate",
        name: "Trung cấp (GI)",
        sessions: [
          { number: 1, title: "Master Gamemaker", content: "• Vòng lặp while\n• Di chuyển hspeed, vspeed\n• Hàm tự tạo & Script." },
          { number: 2, title: "Xử lý va chạm", content: "• Cách xử lý va chạm chuẩn với vòng lặp while và hàm sign\n• Tóm gọn code với script\n• Lập trình nhân vật chính dự án cuối khóa." },
          { number: 3, title: "Cấu trúc điều kiện switch case", content: "• Từ khóa 'with', quản lý trạng thái nhân vật bằng if/switch-case\n• Lập trình hình ảnh và trạng thái thua." },
          { number: 4, title: "Finite State Machine", content: "• Khái niệm FSM\n• Áp dụng FSM vào lập trình nhiều trạng thái phức tạp." },
          { number: 5, title: "Tìm hiểu nền tảng GX GAME", content: "• Hướng dẫn đưa game lên gx.games\n• Kiểm tra checkpoint định kỳ." },
          { number: 6, title: "Xây dựng thuật toán kẻ thù với FSM", content: "• Va chạm đối tượng, ý nghĩa image_index vs image_number\n• Kết hợp FSM cho kẻ thù." },
          { number: 7, title: "Tính kế thừa trong FSM", content: "• Cơ chế kế thừa trong lập trình trạng thái\n• Vận dụng tính kế thừa vào lập trình kẻ thù số 2." },
          { number: 8, title: "Camera thông minh", content: "• Lập trình camera lướt (smooth camera)\n• Cập nhật game lên gx.games." },
          { number: 9, title: "Lên ý tưởng sản phẩm cuối khóa", content: "• Kiểm tra checkpoint 2\n• Phân tích tiêu chí & Tìm kiếm ý tưởng." },
          { number: 10, title: "Hoàn thiện sản phẩm cuối khóa (P1)", content: "• Thực hiện lập trình cho dự án." },
          { number: 11, title: "Hoàn thiện sản phẩm cuối khóa (P2)", content: "• Thực hiện lập trình cho dự án." },
          { number: 12, title: "Hoàn thiện sản phẩm cuối khóa (P3)", content: "• Thực hiện lập trình cho dự án." },
          { number: 13, title: "NGHIỆM THU SẢN PHẨM", content: "• Đóng gói sản phẩm & Thiết kế slide." },
          { number: 14, title: "THUYẾT TRÌNH CUỐI KHÓA", content: "• Thuyết trình giới thiệu dự án." }
        ]
      }
    ]
  },
  {
    id: "scratch",
    name: "Lập trình Scratch (S)",
    levels: [
      { id: "basic", name: "Cơ bản (SCB)", sessions: Array.from({ length: 14 }, (_, i) => ({ number: i+1, title: `Buổi ${i+1}`, content: `Làm quen Scratch cơ bản buổi ${i+1}` })) },
      { id: "advance", name: "Nâng cao (SCA)", sessions: Array.from({ length: 14 }, (_, i) => ({ number: i+1, title: `Buổi ${i+1}`, content: `Phát triển Game phức tạp buổi ${i+1}` })) },
      { id: "intermediate", name: "Trung cấp (SCI)", sessions: Array.from({ length: 14 }, (_, i) => ({ number: i+1, title: `Buổi ${i+1}`, content: `Scratch nâng cao và tư duy logic buổi ${i+1}` })) }
    ]
  }
];
