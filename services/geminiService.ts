
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY is not defined. Please set it in your environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generatePotteryImage(
  userPrompt: string, 
  referenceImage: { data: string; mimeType: string; } | null,
  isEdit: boolean = false
): Promise<string> {
  // Base instructions for the AI
  const baseInstructions = `
    Phong cách: Làng gốm Mỹ Thiện, Quảng Ngãi, Việt Nam, với nét mộc mạc, tự nhiên.
    Bối cảnh: Đặt sản phẩm trên nền gỗ hoặc vải lanh đơn giản, ánh sáng tự nhiên mềm mại.
    Hình ảnh phải trông giống như một bức ảnh chụp sản phẩm thật, không phải hình vẽ 3D.
  `;

  let finalPrompt: string;
  const parts: any[] = [];

  if (referenceImage) {
    parts.push({
      inlineData: {
        data: referenceImage.data,
        mimeType: referenceImage.mimeType,
      },
    });
    if (isEdit) {
      finalPrompt = `Chỉnh sửa hình ảnh sản phẩm gốm được cung cấp theo mô tả sau: "${userPrompt}". Giữ nguyên phong cách và bối cảnh tổng thể của ảnh gốc. ${baseInstructions}`;
    } else {
      finalPrompt = `Dựa vào hình ảnh mẫu được cung cấp, hãy tạo một sản phẩm gốm mới kết hợp với các mô tả sau: "${userPrompt}". ${baseInstructions}`;
    }
  } else {
    finalPrompt = `Tạo một hình ảnh chân thực, chất lượng cao về một sản phẩm gốm sứ thủ công. Mô tả chi tiết sản phẩm: "${userPrompt}". ${baseInstructions}`;
  }
  
  parts.push({ text: finalPrompt });

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts },
        config: {
            imageConfig: {
                aspectRatio: "1:1",
            },
        },
    });
    
    // Iterate through parts to find the image data
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64EncodeString: string = part.inlineData.data;
        return `data:${part.inlineData.mimeType};base64,${base64EncodeString}`;
      }
    }
    
    // If no image part is found
    throw new Error('Không tìm thấy dữ liệu hình ảnh trong phản hồi từ API.');

  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error('Không thể tạo hình ảnh. Đã có lỗi xảy ra với dịch vụ AI.');
  }
}
