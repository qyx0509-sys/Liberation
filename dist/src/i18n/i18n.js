/*
 * 解放 Liberation：扩展界面中英双语 (zh-CN / en)
 * Copyright (c) 2026 zlh and contributors
 * SPDX-License-Identifier: MIT
 *
 * Minimal self-built i18n that fits the existing static popup/options pages:
 * - locale follows the browser UI language by default
 *   (chrome.i18n.getUILanguage() when available, else navigator.language);
 * - a manual override is stored in localStorage under "jiefang.locale"
 *   and toggled by any element with id="btn-locale";
 * - static copy is translated through data-i18n / data-i18n-aria /
 *   data-i18n-title attributes, so no build step is required.
 * Dynamic status strings produced by popup.js/options.js are not covered yet.
 */
(function initI18n(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.JFI18n = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function i18nFactory() {
  'use strict';

  const STORAGE_KEY = 'jiefang.locale';
  const SUPPORTED = Object.freeze(['zh-CN', 'en']);

  const MESSAGES = Object.freeze({
    'zh-CN': Object.freeze({
      appName: '解放',
      popupTitle: '解放 · 申请表自动填写',
      optionsTitle: '解放 · 申请资料管理',
      subtitle: '申请表自动填写 · 本地处理',
      connecting: '连接中',
      advanced: '高级功能',
      rescanPage: '重新检查页面',
      diagnose: '兼容性诊断',
      copyDiagnosis: '复制诊断 JSON',
      downloadDiagnosis: '下载诊断 JSON',
      manageProfile: '管理申请资料',
      materials: '材料库',
      about: '关于解放',
      currentPage: '当前申请页面',
      connectingPage: '正在连接当前页面',
      readingPage: '读取页面信息…',
      preparingCheck: '准备检查可填写内容',
      myProfile: '我的申请资料',
      coverage: '资料覆盖度 —',
      readingProfile: '正在读取本地资料…',
      coverageAria: '申请资料字段覆盖度',
      coverageHelp: '按已维护的申请资料字段统计',
      addProfile: '添加我的申请资料',
      taskProgress: '任务进度',
      notStarted: '尚未开始',
      fillProgressAria: '填写任务进度',
      reviewBeforeFill: '核对预览后开始填写',
      confirmBeforeFill: '填写前会请你确认，不会自动提交。',
      taskActions: '当前任务操作',
      checkAndFill: '检查并开始填写',
      pause: '暂停',
      resume: '继续',
      reviewPending: '处理待确认项',
      viewResult: '查看填写结果',
      viewProblems: '查看问题',
      fillCurrentPage: '仅填写当前页',
      openAssistant: '打开网页助手',
      stop: '停止',
      skip: '跳过',
      rescan: '重新检查',
      needsAttention: '需要处理',
      zeroItems: '0 项',
      nothingPending: '当前没有需要处理的项目',
      viewAll: '查看全部',
      localNoSubmit: '本地处理 · 不自动提交',
      closeAbout: '关闭关于解放',
      aboutTagline: '申请表自动填写助手',
      aboutOrigin: '基于 JobFill 二次开发 · MIT License',
      aboutPrivacy: '数据与材料仅保存在本机浏览器。仅在当前页面本地处理，不会自动提交。',
      myProfileHeading: '我的申请资料',
      coverageLabel: '资料覆盖度',
      loading: '正在加载…',
      import: '导入',
      export: '导出',
      exportJson: '导出 JSON',
      exportMarkdown: '导出 Markdown',
      saveProfile: '保存资料',
      currentModule: '当前模块',
      selectModule: '选择申请资料模块',
      inspector: '资料检查器',
      contents: '内容导航',
      readingData: '正在读取资料…',
      navPersonal: '个人',
      navEducation: '教育',
      personalInfo: '个人信息',
      intention: '求职意向',
      familyInfo: '家庭信息',
      educationBackground: '教育背景',
      languageSkills: '外语能力',
      localeToggle: 'EN',
    }),
    en: Object.freeze({
      appName: 'Liberation',
      popupTitle: 'Liberation · Application form filler',
      optionsTitle: 'Liberation · Profile manager',
      subtitle: 'Application form filler · local only',
      connecting: 'Connecting',
      advanced: 'Advanced',
      rescanPage: 'Re-check page',
      diagnose: 'Compatibility diagnosis',
      copyDiagnosis: 'Copy diagnosis JSON',
      downloadDiagnosis: 'Download diagnosis JSON',
      manageProfile: 'Manage profile',
      materials: 'Documents',
      about: 'About Liberation',
      currentPage: 'Current application page',
      connectingPage: 'Connecting to the current page',
      readingPage: 'Reading page info…',
      preparingCheck: 'Preparing to check fillable fields',
      myProfile: 'My profile',
      coverage: 'Profile coverage —',
      readingProfile: 'Reading local profile…',
      coverageAria: 'Profile field coverage',
      coverageHelp: 'Based on the profile fields you maintain',
      addProfile: 'Add my profile',
      taskProgress: 'Task progress',
      notStarted: 'Not started',
      fillProgressAria: 'Filling task progress',
      reviewBeforeFill: 'Review the preview before filling',
      confirmBeforeFill: 'You confirm before anything is filled. Nothing is auto-submitted.',
      taskActions: 'Current task actions',
      checkAndFill: 'Check and start filling',
      pause: 'Pause',
      resume: 'Resume',
      reviewPending: 'Review pending items',
      viewResult: 'View result',
      viewProblems: 'View problems',
      fillCurrentPage: 'Fill current page only',
      openAssistant: 'Open page assistant',
      stop: 'Stop',
      skip: 'Skip',
      rescan: 'Re-check',
      needsAttention: 'Needs attention',
      zeroItems: '0 items',
      nothingPending: 'Nothing needs your attention right now',
      viewAll: 'View all',
      localNoSubmit: 'Local only · never auto-submits',
      closeAbout: 'Close About Liberation',
      aboutTagline: 'Application form filling assistant',
      aboutOrigin: 'Forked from JobFill · MIT License',
      aboutPrivacy: 'Your data and documents stay in this browser. Processing is local to the current page and nothing is ever auto-submitted.',
      myProfileHeading: 'My profile',
      coverageLabel: 'Profile coverage',
      loading: 'Loading…',
      import: 'Import',
      export: 'Export',
      exportJson: 'Export JSON',
      exportMarkdown: 'Export Markdown',
      saveProfile: 'Save profile',
      currentModule: 'Current section',
      selectModule: 'Select a profile section',
      inspector: 'Profile inspector',
      contents: 'Contents',
      readingData: 'Reading profile…',
      navPersonal: 'Personal',
      navEducation: 'Education',
      personalInfo: 'Personal information',
      intention: 'Career objective',
      familyInfo: 'Family',
      educationBackground: 'Education',
      languageSkills: 'Languages',
      localeToggle: '中文',
    }),
  });

  function normalizeLocale(value) {
    const text = String(value || '').trim().toLowerCase().replace('_', '-');
    if (!text) return null;
    if (text.startsWith('zh')) return 'zh-CN';
    if (text.startsWith('en')) return 'en';
    return null;
  }

  // Browser UI language by default; unsupported languages fall back to English
  // so international users are not dropped into a Chinese-only UI.
  function detectLocale(candidate) {
    const explicit = normalizeLocale(candidate);
    if (explicit) return explicit;
    if (candidate) return 'en';
    return 'zh-CN';
  }

  function storedLocale(storage) {
    try {
      return normalizeLocale(storage?.getItem(STORAGE_KEY));
    } catch {
      return null;
    }
  }

  function browserLanguage() {
    try {
      const ui = globalThis.chrome?.i18n?.getUILanguage?.();
      if (ui) return ui;
    } catch { /* not an extension page */ }
    return globalThis.navigator?.language || '';
  }

  function resolveLocale(storage) {
    return storedLocale(storage) || detectLocale(browserLanguage());
  }

  function t(key, locale) {
    const dict = MESSAGES[normalizeLocale(locale) || 'zh-CN'] || MESSAGES['zh-CN'];
    return dict[key] ?? MESSAGES['zh-CN'][key] ?? key;
  }

  function applyI18n(doc, locale) {
    if (!doc?.querySelectorAll) return locale;
    const resolved = normalizeLocale(locale) || 'zh-CN';
    if (doc.documentElement) doc.documentElement.lang = resolved;
    doc.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = t(el.getAttribute('data-i18n'), resolved);
    });
    doc.querySelectorAll('[data-i18n-aria]').forEach(el => {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'), resolved));
    });
    doc.querySelectorAll('[data-i18n-title]').forEach(el => {
      el.setAttribute('title', t(el.getAttribute('data-i18n-title'), resolved));
    });
    return resolved;
  }

  function init(doc = globalThis.document, storage = globalThis.localStorage) {
    if (!doc) return null;
    const locale = applyI18n(doc, resolveLocale(storage));
    const toggle = doc.getElementById?.('btn-locale');
    if (toggle) {
      toggle.textContent = t('localeToggle', locale);
      toggle.addEventListener('click', () => {
        const next = locale === 'en' ? 'zh-CN' : 'en';
        try { storage?.setItem(STORAGE_KEY, next); } catch { /* private mode */ }
        globalThis.location?.reload?.();
      });
    }
    return locale;
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => init());
    } else {
      init();
    }
  }

  return { MESSAGES, STORAGE_KEY, SUPPORTED, applyI18n, detectLocale, init, normalizeLocale, resolveLocale, t };
});
