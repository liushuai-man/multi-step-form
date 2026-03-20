/**
 * 页面关闭时 保存数据到本地存储
 * @param state 要保存的数据
 * @param key 本地存储键名
 * @returns 保存数据的函数
 */
import debounce from 'lodash-es/debounce';

export function usePersist<T>(state: T, key: string) {
  const saveToLocal = debounce(function () {
    try {
      const data = {
        ...state,
        savedAt: Date.now(), // 记录保存时间
      };
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.warn('localStorage 保存失败', e);
    }
  }, 500);
  return { saveToLocal };
}


