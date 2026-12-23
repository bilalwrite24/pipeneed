import test from 'node:test';
import assert from 'node:assert/strict';
import {
  escapeHtml,
  filterByCategory,
  isSafeWebhookUrl,
  normalizeWebsiteUrl,
  validateContactForm,
} from './contactValidation';

test('validateContactForm accepts valid enquiry and normalizes website URL', () => {
  const result = validateContactForm({
    fullName: '  Alex Mercer  ',
    businessEmail: 'alex@acme-saas.com',
    companyName: 'Acme SaaS',
    website: 'acme-saas.com',
    industry: 'B2B SaaS',
    requiredService: 'AI Sales Intelligence',
    monthlyGoal: 'Build qualified outbound research pipeline',
    projectDetails: 'We need structured account intelligence and decision-maker mapping across North America.',
  });

  assert.equal(result.isValid, true);
  assert.equal(result.sanitized.fullName, 'Alex Mercer');
  assert.equal(result.sanitized.website, 'https://acme-saas.com/');
  assert.deepEqual(result.errors, {});
});

test('validateContactForm rejects missing fields and invalid email', () => {
  const result = validateContactForm({
    fullName: 'A',
    businessEmail: 'not-an-email',
    companyName: '',
    website: 'javascript:alert(1)',
    industry: '',
    requiredService: '',
    monthlyGoal: '',
    projectDetails: 'Too short',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.businessEmail);
  assert.ok(result.errors.companyName);
  assert.ok(result.errors.website);
  assert.ok(result.errors.industry);
  assert.ok(result.errors.requiredService);
  assert.ok(result.errors.projectDetails);
});

test('normalizeWebsiteUrl blocks dangerous schemes and accepts empty optional field', () => {
  assert.deepEqual(normalizeWebsiteUrl(''), { valid: true, normalized: '' });
  assert.equal(normalizeWebsiteUrl('javascript:alert(1)').valid, false);
  assert.equal(normalizeWebsiteUrl('data:text/html,<script>').valid, false);
  assert.deepEqual(normalizeWebsiteUrl('https://pipeneed.io'), {
    valid: true,
    normalized: 'https://pipeneed.io/',
  });
});

test('escapeHtml neutralizes special characters', () => {
  assert.equal(
    escapeHtml('<script>"test" & \'x\'</script>'),
    '&lt;script&gt;&quot;test&quot; &amp; &#39;x&#39;&lt;/script&gt;',
  );
});

test('isSafeWebhookUrl requires https and rejects private/loopback hosts', () => {
  assert.equal(isSafeWebhookUrl('https://hooks.example.com/pipeneed'), true);
  assert.equal(isSafeWebhookUrl('http://hooks.example.com/pipeneed'), false);
  assert.equal(isSafeWebhookUrl('https://localhost/hook'), false);
  assert.equal(isSafeWebhookUrl('https://127.0.0.1/hook'), false);
  assert.equal(isSafeWebhookUrl('https://169.254.169.254/latest/meta-data'), false);
  assert.equal(isSafeWebhookUrl('https://10.0.0.5/hook'), false);
  assert.equal(isSafeWebhookUrl('https://192.168.1.10/hook'), false);
});

test('filterByCategory returns all items or strictly matching subset', () => {
  const sample = [
    { name: 'PropelMatch', filterCategory: 'B2B Technology' },
    { name: 'IP Services', filterCategory: 'Cybersecurity & IT' },
    { name: 'Bypasslines', filterCategory: 'AI & Automation' },
  ];

  assert.equal(filterByCategory(sample, 'All').length, 3);
  assert.deepEqual(
    filterByCategory(sample, 'Cybersecurity & IT').map((item) => item.name),
    ['IP Services'],
  );
});
