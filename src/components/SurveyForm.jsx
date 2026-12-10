// SurveyForm.jsx: รับผิดชอบโครงสร้างของหน้าแบบฟอร์ม

import { RotateCcw, Send } from "lucide-react";
import TextField from "./TextField";
import MovieList from "./MovieList";

function SurveyForm({
  movies,
  formData,
  errors,
  onChange,
  onBlur, // 1. รับ Prop onBlur เพิ่มเข้ามา
  onSubmit,
  onReset,
}) {
  return (
    <form onSubmit={onSubmit} noValidate>
      <TextField
        label="ชื่อ (Name)"
        name="name"
        placeholder="กรุณากรอกชื่อของคุณ"
        value={formData.name}
        onChange={onChange}
        error={errors.name}
        required
      />

      <TextField
        label="อีเมล (Email)"
        name="email"
        type="email"
        placeholder="example@email.com"
        value={formData.email}
        onChange={onChange}
        onBlur={onBlur} // 2. ส่งต่อ onBlur ไปยังช่องอีเมล
        error={errors.email}
        required
      />

      <MovieList
        movies={movies}
        selectedMovie={formData.selectedMovie}
        onChange={onChange}
        error={errors.selectedMovie}
      />

      <div className="mb-6">
        <label
          htmlFor="comment"
          className="block text-sm font-semibold text-gray-800 mb-1.5"
        >
          ความคิดเห็นเกี่ยวกับหนัง (Comments about the movie)
        </label>
        <textarea
          id="comment"
          name="comment"
          rows="4"
          placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
          value={formData.comment}
          onChange={onChange}
          className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg outline-none focus:border-purple-600 transition-colors resize-y"
        />
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </button>

        <button
          type="submit"
          className="flex items-center gap-2 px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg hover:from-indigo-700 hover:to-purple-700 shadow-sm transition-all cursor-pointer"
        >
          <Send className="w-4 h-4" />
          Submit Survey
        </button>
      </div>
    </form>
  );
}

export default SurveyForm;
