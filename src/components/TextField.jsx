// TextField.jsx: Component ช่องกรอกข้อความที่สร้างครั้งเดียว 
// แต่เรียกใช้ซ้ำได้ทั้งช่อง ชื่อ (Name) และ อีเมล (Email) โดยเปลี่ยนแค่ค่าที่ส่งเข้าไป


function TextField({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  onBlur, // 1. รับ Prop onBlur เพิ่มเข้ามา
  error,
  required = false,
}) {
  return (
    <div className="mb-4">
      <label
        htmlFor={name}
        className="block text-sm font-semibold text-gray-800 mb-1.5"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur} // 2. ผูก onBlur เข้ากับแท็ก input
        className={`w-full px-3.5 py-2.5 text-sm border rounded-lg outline-none transition-colors ${
          error
            ? "border-red-500 focus:border-red-500"
            : "border-gray-300 focus:border-purple-600"
        }`}
      />
      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  );
}

export default TextField;
