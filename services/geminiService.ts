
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
- Dùng các đường kẻ phân cách bằng ký tự đơn giản như "--------------------------" hoặc "━━━━━━━━━━━━━━━━━━" để chia các phần.
- Dùng các icon (emoji) ở đầu dòng để làm nổi bật ý (🌟, ✅, 📝, 💡, 🚀).
- Tên học sinh: Bắt đầu bằng icon 👤 sau đó là TÊN HỌC SINH viết hoa (VD: 👤 LÊ THÁI SƠN). Không thêm tiền tố "Học sinh:" hay "Bé:".
- Ngắt dòng rõ ràng, thoáng mắt để đọc tốt trên điện thoại.
`
    : `
YÊU CẦU ĐỊNH DẠNG MARKDOWN:
- Sử dụng cấu trúc Markdown chuẩn (##, ###, **bold**, *italic*).
- Sử dụng bullet points rõ ràng cho các mục lớn.
- Tên học sinh: Sử dụng thẻ tiêu đề ### kèm icon 👤 (VD: ### 👤 LÊ THÁI SƠN). Không thêm tiền tố "Học sinh:".
`;

  const prompt = `
Bạn là GIẢNG VIÊN tại MindX. Nhiệm vụ của bạn là viết báo cáo nhận xét sau buổi học gửi cho phụ huynh.

THÔNG TIN LỚP:
- Tên lớp: ${data.classInfo.className}
- Môn học: ${data.classInfo.subjectName}
- Buổi số: ${data.classInfo.sessionNumber}
- Nội dung bài học chính: ${data.classInfo.lessonContent}

DANH SÁCH HỌC SINH & GHI CHÚ:
${data.students.map(s => `- ${s.name}: ${s.notes || "(Học tập bình thường, nắm vững bài)"}`).join('\n')}

${formatInstruction}

YÊU CẦU NỘI DUNG:
1. Lời chào: "Chào quý phụ huynh 👋, Em là Giảng viên lớp ${data.classInfo.className}, xin phép được thông báo nội dung buổi ${data.classInfo.sessionNumber} và nhận xét của các con."
2. Nhận xét chung: Tóm tắt ngắn gọn, tích cực về không khí lớp.
3. Nhận xét cá nhân: 
   - Với mỗi học sinh, viết tên theo định dạng đã yêu cầu ở trên, sau đó là MỘT ĐOẠN VĂN nhận xét duy nhất (không gạch đầu dòng các tiêu chí).
   - Lồng ghép khéo léo 7 tiêu chí: Thái độ, Giao tiếp, Giải quyết vấn đề, Kỹ năng máy tính, Tư duy thuật toán, Kiến thức bài học, Sáng tạo.
   - Văn phong tự nhiên, khích lệ. Nếu ghi chú trống, hãy khẳng định bé nắm vững kiến thức "${data.classInfo.lessonContent}".
4. Lời chúc & Dặn dò: Nhắc làm bài tập về nhà. 
5. Lời kết: Kết thúc bằng "Cảm ơn quý phụ huynh đã tin tưởng đồng hành cùng MindX và các con!". Tuyệt đối KHÔNG ghi "Trân trọng" hay ký tên giáo vụ.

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
