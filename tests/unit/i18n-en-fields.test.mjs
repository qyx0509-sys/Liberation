import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';

const require = createRequire(import.meta.url);
const I18n = require('../../src/i18n/i18n.js');
const Fields = require('../../src/mappings/field-aliases.js');
const Sections = require('../../src/mappings/section-aliases.js');

test('i18n locale detection follows browser language with English fallback', () => {
  assert.equal(I18n.detectLocale('zh-CN'), 'zh-CN');
  assert.equal(I18n.detectLocale('zh_TW'), 'zh-CN');
  assert.equal(I18n.detectLocale('en-US'), 'en');
  assert.equal(I18n.detectLocale('fr-FR'), 'en');
  assert.equal(I18n.detectLocale(''), 'zh-CN');
});

test('i18n dictionaries have identical keys', () => {
  assert.deepEqual(
    Object.keys(I18n.MESSAGES.en).sort(),
    Object.keys(I18n.MESSAGES['zh-CN']).sort(),
  );
  assert.equal(I18n.t('checkAndFill', 'en'), 'Check and start filling');
  assert.equal(I18n.t('checkAndFill', 'zh-CN'), '检查并开始填写');
});

test('english field aliases exist for international application forms', () => {
  const cases = {
    'basic.firstName': 'firstname',
    'basic.lastName': 'lastname',
    'basic.birthday': 'dateofbirth',
    'contact.email': 'emailaddress',
    'contact.phone': 'phonenumber',
    'contact.address': 'streetaddress',
    'contact.linkedin': 'linkedin',
    'contact.github': 'github',
    'education[].school': 'universityname',
    'education[].major': 'fieldofstudy',
    'education[].gpa': 'cumulativegpa',
    'education[].graduationDate': 'graduationdate',
    'internships[].company': 'employer',
    'internships[].position': 'jobtitle',
    'application.personalStatement': 'statementofpurpose',
  };
  for (const [path, alias] of Object.entries(cases)) {
    assert.ok(Fields.FIELD_ALIASES[path]?.includes(alias), `${path} missing ${alias}`);
  }
  // Chinese aliases remain intact.
  assert.ok(Fields.FIELD_ALIASES['basic.name'].includes('姓名'));
  assert.ok(Fields.FIELD_ALIASES['education[].major'].includes('专业'));
});

test('english section headings classify correctly', () => {
  assert.equal(Sections.classifySection('Education').section, 'education');
  assert.equal(Sections.classifySection('Work Experience').section, 'internship');
  assert.equal(Sections.classifySection('Personal Information').section, 'basic');
  assert.equal(Sections.classifySection('Awards and Honors').section, 'awards');
  assert.equal(Sections.classifySection('Publications').section, 'papers');
  assert.equal(Sections.classifySection('教育经历').section, 'education');
});

test('english sample profile resolves through the semantic layer', () => {
  const sample = JSON.parse(readFileSync(new URL('../../samples/sample-resume-en.json', import.meta.url), 'utf8'));
  const view = Fields.buildResumeView(sample);
  assert.equal(Fields.resolveValue(view, 'basic.firstName'), 'Jane');
  assert.equal(Fields.resolveValue(view, 'basic.lastName'), 'Doe');
  assert.equal(Fields.resolveValue(view, 'contact.linkedin'), 'https://www.linkedin.com/in/example');
  assert.equal(Fields.resolveValue(view, 'education[].school'), 'Example University');
  assert.equal(Fields.resolveValue(view, 'education[].graduationDate'), '2026-06');
});
