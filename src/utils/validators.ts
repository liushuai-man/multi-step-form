/**
 * 邮箱校验
 * @param email 邮箱
 * @returns 是否校验通过
 */
export function validateEmail(email: string): {
  valid: boolean;
  message?: string;
} {
  const reggx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!reggx.test(email)) {
    return { valid: false, message: '请输入正确的邮箱格式' };
  }
  return { valid: true };
}

/**
 * 手机号校验
 * @param phone 手机号
 * @returns 是否校验通过
 */

export function validatePhone(phone: string): {
  valid: boolean;
  message?: string;
} {
  const reggx = /^1[3-9]\d{9}$/;
  if (!reggx.test(phone)) {
    return { valid: false, message: '请输入正确的手机号格式' };
  }
  return { valid: true };
}

/**
 * 非空校验
 * @param value 值
 * @returns 是否校验通过
 */
export function validateRequired(value: string): {
  valid: boolean;
  message?: string;
} {
  if (!value.trim()) {
    return { valid: false, message: '请输入' };
  }
  return { valid: true };
}