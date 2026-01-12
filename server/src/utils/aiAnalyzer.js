

const HUGGING_FACE_TOKEN = process.env.HUGGING_FACE_TOKEN;
const MODEL_URL = "https://api-inference.huggingface.co/models/Mistral-7B-Instruct-v0.2";

export const analyzeCourseContent = async (description) => {
  try {
    if(!HUGGING_FACE_TOKEN) throw new Error("Missing HF Token");

    const prompt = `Analyze this course: "${description}". Return JSON: {"difficulty": "Beginner", "key_concepts": ["test"], "summary": "test"}`;

    // Node 22 global fetch
    const response = await fetch(MODEL_URL, {
      headers: { 
        Authorization: `Bearer ${HUGGING_FACE_TOKEN}`,
        "Content-Type": "application/json"
      },
      method: "POST",
      body: JSON.stringify({ inputs: prompt }),
    });

    const result = await response.json();
    
    // AI models often return an array or a string inside an object
    let generatedText = result[0]?.generated_text || result.generated_text;

    // Logic: Find the first '{' and last '}' to extract clean JSON
    const jsonStart = generatedText.indexOf('{');
    const jsonEnd = generatedText.lastIndexOf('}') + 1;
    const cleanJson = generatedText.substring(jsonStart, jsonEnd);

    return JSON.parse(cleanJson);
  } catch (error) {
    console.error("AI Analysis Failed:", error);
    // Safe fallbacks so the course still gets created
    return { 
      difficulty: 'Beginner', 
      key_concepts: ['General'], 
      summary: 'Course content under review.' 
    };
  }
};