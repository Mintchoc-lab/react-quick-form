// App.jsx (Parent / Smart Component): เป็นศูนย์กลางควบคุมการทำงาน เก็บ State ทั้งหมด และตัดสินใจว่าจะแสดงหน้าไหน


import { useState } from "react";
import { Film } from "lucide-react";
import { movies } from "./constants/movies";
import { validateSurveyForm, validateEmail } from "./utils/validation";
import SurveyForm from "./components/SurveyForm";
import SurveySummary from "./components/SurveySummary";

const INITIAL_FORM_DATA = {
  name: "",
  email: "",
  selectedMovie: "",
  comment: "",
};

function App() {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // ล้างข้อความแจ้งเตือนทันทีเมื่อผู้ใช้กลับมาพิมพ์แก้ไข
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // ตรวจสอบความถูกต้องเมื่อผู้ใช้คลิกออกจากช่องกรอกข้อมูล (หลุดโฟกัส)
  const handleBlur = (e) => {
    const { name, value } = e.target;

    if (name === "email") {
      if (!value || value.trim() === "") {
        setErrors((prev) => ({ ...prev, email: "โปรดใส่อีเมลของคุณ" }));
      } else if (!validateEmail(value)) {
        setErrors((prev) => ({
          ...prev,
          email:
            "รูปแบบอีเมลไม่ถูกต้อง กรุณาระบุชื่ออีเมลด้วยตัวอักษรภาษาอังกฤษ (a-z), ตัวเลข (0-9) หรือเครื่องหมายจุด (.) เท่านั้น ตัวอย่าง: example@email.com",
        }));
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateSurveyForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
  };

  const handleRestart = () => {
    handleReset();
    setIsSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 flex justify-center items-start">
      <div className="w-full max-w-md bg-white rounded-xl shadow-md overflow-hidden">
        {/* Header สีม่วงไล่เฉด */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 flex items-center gap-2.5 text-white">
          <Film className="w-6 h-6" />
          <h1 className="text-xl font-bold tracking-tight">Movie Survey</h1>
        </div>

        {/* Body สลับแสดงระหว่างหน้าฟอร์มกับหน้าสรุปผล */}
        <div className="p-6">
          {isSubmitted ? (
            <SurveySummary formData={formData} onRestart={handleRestart} />
          ) : (
            <SurveyForm
              movies={movies}
              formData={formData}
              errors={errors}
              onChange={handleChange}
              onBlur={handleBlur}
              onSubmit={handleSubmit}
              onReset={handleReset}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
