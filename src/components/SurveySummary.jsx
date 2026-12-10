// SurveySummary.jsx: รับผิดชอบการแสดงผลสรุปข้อมูลหลังจากผู้ใช้ส่งฟอร์มสำเร็จ


import { CircleCheck, RotateCcw } from "lucide-react";

function SurveySummary({ formData, onRestart }) {
  return (
    <div>
      <div className="p-5 bg-emerald-50/70 border border-emerald-200 rounded-xl mb-6">
        <div className="flex items-center gap-2 text-emerald-700 font-bold text-base mb-4">
          <CircleCheck className="w-5 h-5 text-emerald-600" />
          <span>Survey submitted successfully!</span>
        </div>

        <div className="space-y-2.5 text-sm">
          <div className="grid grid-cols-3">
            <span className="text-gray-600">ชื่อ (์Name) :</span>
            <span className="col-span-2 font-medium text-gray-900">
              {formData.name}
            </span>
          </div>

          <div className="grid grid-cols-3"> 
            <span className="text-gray-600">อีเมล (Email) :</span>
            <span className="col-span-2 font-medium text-gray-900">
              {formData.email}
            </span>
          </div>

          <div className="grid grid-cols-3">
            <span className="text-gray-600">หนังที่เลือก (Selected Movie) :</span>
            <span className="col-span-2 font-medium text-purple-700">
              {formData.selectedMovie}
            </span>
          </div>

          {formData.comment.trim() !== "" && (
            <div className="grid grid-cols-3 pt-1 border-t border-emerald-100">
              <span className="text-gray-600">ความคิดเห็น (Comment) :</span>
              <span className="col-span-2 text-gray-800 whitespace-pre-line">
                {formData.comment}
              </span>
            </div>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={onRestart}
        className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-white bg-zinc-900 rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
      >
        <RotateCcw className="w-4 h-4" />
      Take Survey Again
      </button>
    </div>
  );
}

export default SurveySummary;
