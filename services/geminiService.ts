
import { GoogleGenAI } from "@google/genai";
import { ReportData } from "../types";

export const generateReport = async (data: ReportData): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const isZalo = data.format === 'zalo';

  const formatInstruction = isZalo 
    ? `
YÊU CẦU ĐỊNH DẠNG TỐI ƯU CHO ZALO (QUAN TRỌNG):
- TUYỆT ĐỐI KHÔNG dùng ký tự Markdown như **, __, ###, *, []. Zalo sẽ hiển thị chúng như văn bản rác.
- Dùng CHỮ IN HOA cho các tiêu đề mục.
- Dùng các đường kẻ phân cách bằng ký tự như "━━━━━━━━━━━━━━━━━━" để chia các phần.
- Dùng các icon (emoji) ở đầu dòng (🌟, ✅, 📝, 💡, 🚀).
- Tên học sinh: Bắt đầu bằng icon 👤 sau đó là TÊN HỌC SINH viết hoa (VD: 👤 LÊ THÁI SƠN). Tuyệt đối không thêm chữ "Học sinh:".
- Ngắt dòng rõ ràng, thoáng mắt.
`
    : `
YÊU CẦU ĐỊNH DẠNG MARKDOWN:
- Sử dụng cấu trúc Markdown chuẩn (##, ###, **bold**).
- Tên học sinh: Sử dụng thẻ tiêu đề ### kèm icon 👤 (VD: ### 👤 LÊ THÁI SƠN).
`;

  const studentDataText = data.students.map(s => {
    const status = s.isAbsent ? "(VẮNG MẶT)" : "";
    const score = s.homeworkScore ? `(Điểm BTVN: ${s.homeworkScore}/10)` : "";
    const note = s.notes ? ` - Diễn biến: ${s.notes}` : " - (Học tập tốt, nắm vững kiến thức bài học)";
    return `- ${s.name} ${status} ${score}${note}`;
  }).join('\n');

  const prompt = `
Bạn là GIẢNG VIÊN tại MindX. Hãy viết báo cáo nhận xét buổi học.

THÔNG TIN LỚP:
- Tên lớp: ${data.classInfo.className}
- Môn học: ${data.classInfo.subjectName}
- Buổi số: ${data.classInfo.sessionNumber}
- Nội dung bài học: ${data.classInfo.lessonContent}

DANH SÁCH HỌC SINH & DỮ LIỆU BUỔI HỌC:
${studentDataText}

${formatInstruction}

YÊU CẦU NỘI DUNG:
1. Lời chào: "Chào quý phụ huynh 👋, Em là Giảng viên lớp ${data.classInfo.className}, xin phép được thông báo nội dung buổi ${data.classInfo.sessionNumber} và nhận xét của các con."
2. Nội dung buổi học: Tóm tắt các ý chính từ "Nội dung bài học" bằng các gạch đầu dòng ✅.
3. Nhận xét chung: Viết một đoạn ngắn (2-3 câu) về không khí lớp học.
4. Nhận xét cá nhân: 
   - Với học sinh CÓ MẶT: Ghi "👤 TÊN HỌC SINH", sau đó là MỘT ĐOẠN VĂN nhận xét tổng hợp (Thái độ, Giao tiếp, Giải quyết vấn đề, Kỹ năng máy tính, Tư duy thuật toán, Kiến thức, Sáng tạo). Lồng ghép khéo léo điểm BTVN vào đoạn văn này nếu có.
   - Với học sinh VẮNG MẶT: Thông báo bé vắng mặt và nhắc bé xem lại bài/video.
5. Dặn dò (QUAN TRỌNG): Viết lời dặn dò hướng TRỰC TIẾP đến CÁC CON (Học sinh). Ví dụ: "Các con nhớ hoàn thành..." hoặc "Các con hãy trau chuốt...", KHÔNG viết "Ba mẹ nhắc các con...".
6. Lời kết: "Cảm ơn quý phụ huynh đã tin tưởng đồng hành cùng MindX và các con!". Tuyệt đối KHÔNG ghi "Trân trọng" hay ký tên ở cuối.

Ngôn ngữ: Tiếng Việt.
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Không thể tạo báo cáo. Vui lòng thử lại.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Lỗi khi kết nối với AI. Vui lòng kiểm tra lại kết nối.");
  }
};
