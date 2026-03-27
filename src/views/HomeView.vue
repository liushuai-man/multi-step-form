<template>
  <div class="home">
    <div id="container">
      <div class="box">
        <div class="navbar">
          <ul>
            <li v-for="tab in tabs" :key="tab.id" class="step">
              <div
                :class="['num', { clicked: tab.id === commonsStore.nowTab }]"
                @click="changeTab(tab.id)"
              >
                <div v-if="!commonsStore.completedSteps.includes(tab.id)">
                  {{ tab.id }}
                </div>
                <div v-else>√</div>
              </div>
              <div class="item">
                <div class="step-nm">{{ t(`steps.step${tab.id}`) }}</div>
                <div class="name">{{ t(`steps.strp${tab.id}Title`) }}</div>
              </div>
            </li>
          </ul>
        </div>

        <div class="content">
          <div class="title top-area" v-if="nowContent.title">
            {{ t(`steps.strp${commonsStore.nowTab}Title`) }}
          </div>
          <div class="semi-title" v-if="nowContent.semititle">
            {{ t(`steps.strp${commonsStore.nowTab}Semititle`) }}
          </div>
          <div class="forms">
            <!--          STEP 1          -->
            <div v-if="commonsStore.nowTab === '1'">
              <div class="form form-name">
                <div class="labels">
                  <label for="name" class="label-name">{{
                    t('form.name')
                  }}</label>
                  <label
                    for="name"
                    v-if="
                      isNameValid === false &&
                      commonsStore.personalInfo.name !== ''
                    "
                    class="alert"
                    >{{ t('common.required') }}</label
                  >
                </div>
                <div class="input-container">
                  <input
                    v-model="commonsStore.personalInfo.name"
                    type="text"
                    id="name"
                    :placeholder="$t('form.namePlaceholder')"
                    :class="[{ error: isNameValid === false }]"
                    required
                  />
                  <valid-icon
                    v-if="commonsStore.personalInfo.name !== ''"
                    :is-valid="isNameValid"
                  />
                </div>
              </div>

              <div class="form form-email">
                <div class="labels">
                  <label for="email" class="label-name">{{
                    $t('form.email')
                  }}</label>
                  <label
                    for="email"
                    v-if="
                      isEmailValid === false &&
                      commonsStore.personalInfo.email !== ''
                    "
                    class="alert"
                    >{{ t('common.invalidEmail') }}</label
                  >
                </div>
                <div class="input-container">
                  <input
                    v-model="commonsStore.personalInfo.email"
                    type="text"
                    id="email"
                    :placeholder="t('form.emailPlaceholder')"
                    :class="[{ error: isEmailValid === false }]"
                    required
                  />
                  <valid-icon
                    v-if="commonsStore.personalInfo.email !== ''"
                    :is-valid="isEmailValid"
                  />
                </div>
              </div>

              <div class="form form-phone">
                <div class="labels">
                  <label for="phone" class="label-name">{{
                    t('form.phone')
                  }}</label>
                  <label
                    for="phone"
                    v-if="
                      isPhoneValid === false &&
                      commonsStore.personalInfo.phone !== ''
                    "
                    class="alert"
                    >{{ $t('common.invalidPhone') }}</label
                  >
                </div>
                <div class="input-container">
                  <input
                    v-model="commonsStore.personalInfo.phone"
                    type="text"
                    id="phone"
                    :placeholder="$t('form.phonePlaceholder')"
                    :class="[{ error: isPhoneValid === false }]"
                    required
                  />
                  <valid-icon
                    v-if="commonsStore.personalInfo.phone !== ''"
                    :is-valid="isPhoneValid"
                  />
                </div>
              </div>
            </div>

            <!--          STEP 2          -->
            <div v-else-if="commonsStore.nowTab === '2'">
              <!-- 3 buttons -->
              <div class="options">
                <button
                  v-for="item in items.STEP2"
                  :key="item.name"
                  :class="[
                    'option non-selected',
                    { selected: item.id === commonsStore.plan },
                  ]"
                  @click="commonsStore.setPlanItem(item.id)"
                >
                  <img
                    :src="require(`@/assets/images/${item.icon}`)"
                    class="icon"
                  />
                  <div class="info">
                    <div class="option-nm card-nm">{{ item.name }}</div>
                    <div class="dollar card-des" v-if="!isYearly">
                      {{ item.monthly }}
                    </div>
                    <div class="dollar card-des" v-if="isYearly">
                      {{ item.yearly }}
                    </div>
                    <div v-if="isYearly" class="discount">
                      {{ item.discount }}
                    </div>
                  </div>
                </button>
              </div>

              <!-- toggle -->
              <div class="select-area">
                <div class="btn-area">
                  <span :class="['period', { 'm-or-y': !isYearly }]">{{
                    $t('form.monthly')
                  }}</span>
                  <span class="toggle">
                    <input
                      type="checkbox"
                      id="toggle"
                      :value="isYearly"
                      @change="setOptions"
                      hidden
                    />
                    <label for="toggle" class="switch">
                      <span class="toggle-btn"></span>
                    </label>
                  </span>
                  <span :class="['period', { 'm-or-y': isYearly }]">{{
                    $t('form.yearly')
                  }}</span>
                </div>
              </div>
            </div>

            <!--          STEP 3          -->
            <div v-else-if="commonsStore.nowTab === '3'" class="third-step">
              <div class="addons">
                <button
                  v-for="addon in items.STEP3"
                  :key="addon.id"
                  :class="[
                    'addon non-selected',
                    { selected: commonsStore.addons.indexOf(addon) !== -1 },
                  ]"
                  @click="commonsStore.setAddonItems(addon)"
                >
                  <span
                    :class="[
                      'checkbox',
                      { check: commonsStore.addons.indexOf(addon) !== -1 },
                    ]"
                  >
                    <img src="@/assets/images/icon-checkmark.svg" />
                  </span>
                  <div class="txts">
                    <div class="card-nm">{{ addon.title }}</div>
                    <div class="card-des">{{ addon.semititle }}</div>
                  </div>
                  <div class="price" v-if="!isYearly">{{ addon.monthly }}</div>
                  <div class="price" v-if="isYearly">{{ addon.yearly }}</div>
                </button>
              </div>
            </div>

            <!--          STEP 4          -->
            <div v-else-if="commonsStore.nowTab === '4'" class="finishing">
              <div class="costs">
                <div
                  :class="[
                    'plan-wrap',
                    { plus: commonsStore.addons.length !== 0 },
                  ]"
                >
                  <div class="plan">
                    <div class="name impt-txt">
                      <div>{{ nowPlan.name }}</div>
                      <div v-if="!isYearly">&nbsp;（月度）</div>
                      <div v-if="isYearly">&nbsp;（年度）</div>
                    </div>
                    <div
                      @click="() => (commonsStore.nowTab = '2')"
                      class="change-plan"
                    >
                      {{ $t('form.changePlan') }}
                    </div>
                  </div>
                  <div class="plan-cost mg-lft impt-txt">
                    <span class="">{{
                      isYearly ? nowPlan.yearly : nowPlan.monthly
                    }}</span>
                  </div>
                </div>

                <div class="addon-wrap" v-if="commonsStore.addons.length !== 0">
                  <div
                    v-for="addon in commonsStore.addons"
                    :key="addon.id"
                    class="addons"
                  >
                    <span>{{ addon.title }}</span>
                    <div class="addon-cost mg-lft">
                      <span v-if="!isYearly">{{ addon.monthly }}</span>
                      <span v-if="isYearly">{{ addon.yearly }}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="total">
                <span v-if="!isYearly">{{ t('form.totalMonthly') }}</span>
                <span v-if="isYearly">{{ t('form.totalYearly') }}</span>
                <span class="total-cost mg-lft">{{ totalCost }}</span>
              </div>
            </div>

            <!--          Thank you page          -->
            <div v-if="commonsStore.nowTab === '5'">
              <div class="appreciate">
                <img
                  src="@/assets/images/icon-thank-you.svg"
                  class="thankyou-icon"
                />
                <div class="thank-you">{{ $t('steps.thankYou') }}</div>
                <div class="notice">
                  {{ $t('steps.notice') }}
                </div>
              </div>
            </div>
          </div>
          <div
            :class="['btns', { none: commonsStore.nowTab === '5' }]"
            v-if="commonsStore.nowTab !== '5'"
          >
            <button
              class="lft-btn"
              @click="goBack"
              v-if="commonsStore.nowTab !== '1'"
            >
              {{ $t('common.back') }}
            </button>
            <button
              class="rgt-btn"
              v-if="commonsStore.nowTab !== '4'"
              @click="onSubmit"
            >
              {{ $t('common.next') }}
            </button>
            <button
              class="rgt-btn confirm"
              v-else-if="commonsStore.nowTab === '4'"
              @click="onSubmit"
            >
              {{ $t('common.confirm') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
  <LanguageSwitcher />
</template>

<script setup lang="ts">
/* eslint-disable */
import { ref, watch, onMounted, computed, onUnmounted } from 'vue';
import type { Ref } from 'vue';
import { useCommonsStore } from '@/stores/commons';
import { IContent } from '@/types/content';
import _ from 'lodash-es';
import { IStep2, IStep3 } from '@/types/items';
import { useLoadFromLocal } from '@/composables/useLoadFromLocal';
import { usePersist } from '@/composables/usePersist';
import {
  validateEmail,
  validatePhone,
  validateRequired,
} from '@/utils/validators';
import debounce from 'lodash-es/debounce';
import ValidIcon from '@/components/ValidIcon.vue';
import { t } from '@/utils/i18n';
import LanguageSwitcher from '@/components/LanguageSwitcher.vue';
import { useI18n } from 'vue-i18n';
const tabs = require('@/assets/data/tabs-info.json');
const content = require('@/assets/data/content.json');
const items = require('@/assets/data/items.json');
const { locale } = useI18n();
const commonsStore = useCommonsStore();
const { saveToLocal } = usePersist(commonsStore, 'formDraft');
commonsStore.$subscribe((mutation, state) => {
  if (commonsStore.nowTab !== '5') {
    saveToLocal();
  }
});
onMounted(() => {
  const savedData = useLoadFromLocal('formDraft');
  if (savedData) {
    commonsStore.personalInfo = savedData.personalInfo;
    commonsStore.plan = savedData.plan;
    commonsStore.addons = savedData.addons;
  }
});

// 现在显示的内容
let nowContent: Ref<IContent> = ref({
  id: '',
  title: '',
  semititle: '',
});
// 切换tab内容
const setTabContent = (tabId: string) => {
  commonsStore.setTabActive(tabId);
  content.forEach((item: IContent) => {
    if (item.id === commonsStore.nowTab) {
      nowContent.value = item;
    }
  });
};

const onSubmit = (): void => {
  if (isStepComplete.value) {
    if (commonsStore.nowTab === '4') {
      localStorage.removeItem('formDraft');
      // 可选：重置表单数据
      commonsStore.personalInfo = { name: '', email: '', phone: '' };
      commonsStore.plan = '';
      commonsStore.addons = [];
      commonsStore.completedSteps = [];
    }
    setTabContent(String(Number(commonsStore.nowTab) + 1));
  } else {
    alert(t('common.incompleteForm'));
  }
};

const goBack = (): void => {
  setTabContent(String(Number(commonsStore.nowTab) - 1));
};

// step2
const isYearly: Ref<boolean> = ref(false);
const setOptions = () => {
  isYearly.value = !isYearly.value;
};

// step4
let totalCost: Ref<string> = ref('');
let nowPlan: Ref<IStep2> = ref(_.cloneDeep(items.STEP2[0]));

const setSelectedOptions = () => {
  items.STEP2.forEach((item: IStep2) => {
    if (item.id === commonsStore.plan) {
      nowPlan.value = item;
    }
  });
  sumCost();
};

const sumCost = () => {
  const planCost: string = isYearly.value
    ? _.cloneDeep(nowPlan.value).yearly.replace(/[^0-9]/g, '')
    : _.cloneDeep(nowPlan.value).monthly.replace(/[^0-9]/g, '');
  let addonCosts: Array<number> = [];
  commonsStore.addons.forEach((addon: IStep3) => {
    isYearly.value
      ? addonCosts.push(
          Number(_.cloneDeep(addon).yearly.replace(/[^0-9]/g, ''))
        )
      : addonCosts.push(
          Number(_.cloneDeep(addon).monthly.replace(/[^0-9]/g, ''))
        );
  });

  totalCost.value = isYearly.value
    ? '$' + String(Number(planCost) + _.sum(addonCosts)) + '/yr'
    : '$' + String(Number(planCost) + _.sum(addonCosts)) + '/mo';
};

watch(
  () => commonsStore.nowTab,
  () => {
    if (commonsStore.nowTab === '4') {
      setSelectedOptions();
    }
  }
);

const changeTab = (tabId: string) => {
  if (commonsStore.completedSteps.includes(tabId)) {
    setTabContent(tabId);
  } else {
    alert(t('common.completeCurrentStep'));
  }
};
// 检查当前步骤是否完成
const isStepComplete = computed(() => {
  switch (commonsStore.nowTab) {
    case '1':
      const isStep1Complete =
        isNameValid.value && isEmailValid.value && isPhoneValid.value;
      if (isStep1Complete) {
        commonsStore.setCompletedStep('1');
      }
      return isStep1Complete;
    case '2':
      const isStep2Complete = !!commonsStore.plan;
      if (isStep2Complete) {
        commonsStore.setCompletedStep('2');
      }
      return isStep2Complete;
    case '3':
      commonsStore.setCompletedStep('3');
      return true;
    case '4':
      commonsStore.setCompletedStep('4');
      return true;
    default:
      return false;
  }
});
// step1
const rawValidation = ref({
  name: true,
  email: true,
  phone: true,
});

// 防抖验证函数
const debouncedValidate = debounce(() => {
  rawValidation.value = {
    name: validateRequired(commonsStore.personalInfo.name).valid,
    email: validateEmail(commonsStore.personalInfo.email).valid,
    phone: validatePhone(commonsStore.personalInfo.phone).valid,
  };
}, 300);
watch(
  [() => commonsStore.personalInfo, () => locale.value],
  () => {
    debouncedValidate();
  },
  { deep: true }
);
// 使用 computed 缓存验证结果
const isNameValid = computed(() => rawValidation.value.name);
const isEmailValid = computed(() => rawValidation.value.email);
const isPhoneValid = computed(() => rawValidation.value.phone);

setTabContent('1');
onUnmounted(() => {
  localStorage.removeItem('formDraft');
});
</script>
<style scoped>
.input-container {
  display: flex;
  align-items: center;
}
</style>
