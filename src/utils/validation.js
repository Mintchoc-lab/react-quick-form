export function validateEmail(email) {
  const emailRegex = /^[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
     return emailRegex.test(email); 
}

export function validateSurveyForm(formData) {
  const errors = {};

  if (!formData.name || formData.name.trim() === "") {
    errors.name = "โปรดใส่ชื่อของคุณ (Please enter your name)";
  }

  if (!formData.email || formData.email.trim() === "") {
    errors.email = "โปรดใส่อีเมลของคุณ (Please enter your email address)";
  } else if (!validateEmail(formData.email)) {
    errors.email = "รูปแบบอีเมลไม่ถูกต้อง กรุณาระบุชื่ออีเมลด้วยตัวอักษรภาษาอังกฤษ (a-z), ตัวเลข (0-9) หรือเครื่องหมายจุด (.) เท่านั้น ตัวอย่าง: example@email.com";
  }

  if (!formData.selectedMovie) {
    errors.selectedMovie = "กรุณาเลือกหนังที่คุณชอบ (Please select your favorite movie)";
  }

  return errors;
}
