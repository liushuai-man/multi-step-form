/**
 * 页面启动时 从本地存储加载数据
 * @param key 本地存储键名
 * @returns 加载的数据
 */

import { useCommonsStore } from '@/stores/commons';

export function useLoadFromLocal(key: string) {
  const data = localStorage.getItem(key);
  if (!data) {
    return null;
  }
  const parsed = JSON.parse(data);

  // 7天过期判断
  const EXPIRE = 7 * 24 * 60 * 60 * 1000;
  if (Date.now() - parsed.savedAt > EXPIRE) {
    localStorage.removeItem(key);
    return null;
  }
const commonsStore = useCommonsStore();
commonsStore.setTabActive(parsed.nowTab);
commonsStore.setPlanItem(parsed.plan);
commonsStore.setAddonItems(parsed.addons);
  return parsed;
}


