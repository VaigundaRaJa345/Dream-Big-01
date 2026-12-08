import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CLIENTS,
  PROJECTS,
  SERVICES,
  PROCESS_STEPS,
  filterProjectsByCategory,
  getClientBySlug,
  getProjectBySlug,
  getProjectsForClient,
  getRelatedProjectsForService,
  getServiceBySlug,
} from '../data/catalog';
import {
  buildContactPayload,
  hasValidationErrors,
  validateContactForm,
} from './validation';

test('catalog preserves all 3 verified clients without inventing fake brands', () => {
  assert.equal(CLIENTS.length, 3);
  const names = CLIENTS.map((c) => c.name);
  assert.deepEqual(names, [
    'Future Fortune',
    'Valli Enterprises | Softyn',
    'AbhiVairavan',
  ]);
});

test('catalog defines all 8 requested agency services with unique slugs and FAQs', () => {
  assert.equal(SERVICES.length, 8);
  const slugs = new Set(SERVICES.map((s) => s.slug));
  assert.equal(slugs.size, 8);
  for (const service of SERVICES) {
    assert.ok(service.problemsSolved.length >= 3, `${service.slug} should list problems solved`);
    assert.ok(service.deliverables.length >= 4, `${service.slug} should list deliverables`);
    assert.ok(service.faqs.length >= 2, `${service.slug} should include FAQs`);
  }
});

test('catalog defines 5 structured process steps from Discover to Launch & Grow', () => {
  assert.equal(PROCESS_STEPS.length, 5);
  assert.equal(PROCESS_STEPS[0].title, 'Discover');
  assert.equal(PROCESS_STEPS[4].title, 'Launch & Grow');
});

test('portfolio lookup and category filtering work accurately', () => {
  assert.equal(filterProjectsByCategory('All').length, PROJECTS.length);
  const brandingSocial = filterProjectsByCategory('Branding & Social Media');
  assert.equal(brandingSocial.length, 1);
  assert.equal(brandingSocial[0].clientName, 'AbhiVairavan');

  const ffProject = getProjectBySlug('future-fortune');
  assert.ok(ffProject);
  assert.equal(ffProject.clientName, 'Future Fortune');

  const client = getClientBySlug('valli-enterprises-softyn');
  assert.ok(client);
  assert.equal(getProjectsForClient(client.slug).length, 1);

  const webService = getServiceBySlug('website-design-development');
  assert.ok(webService);
  assert.ok(getRelatedProjectsForService('branding-creative-design').length === 3);
});

test('contact form validation rejects missing or malformed fields', () => {
  const errors = validateContactForm({
    name: '',
    company: '',
    email: 'invalid-email',
    phone: '123',
    service: '',
    budget: '',
    type: '',
    message: 'Hi',
  });
  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.service);
  assert.ok(errors.message);
});

test('contact form validation accepts valid inquiry and builds sheet-compatible payload', () => {
  const valid = {
    name: 'Karthik Rajan',
    company: 'Apex Engineering',
    email: 'karthik@apex.in',
    phone: '+91 98400 12345',
    service: 'Website Design & Development',
    budget: '₹50,000 – ₹1,50,000',
    type: 'Website Design & Development',
    message: 'We need a redesigned B2B website with clear product pages and inquiry tracking.',
  };

  const errors = validateContactForm(valid);
  assert.equal(hasValidationErrors(errors), false);

  const payload = buildContactPayload(valid);
  assert.equal(payload.name, 'Karthik Rajan');
  assert.equal(payload.email, 'karthik@apex.in');
  assert.equal(payload.phone, '+91 98400 12345');
  assert.equal(payload.type, 'Website Design & Development');
  assert.ok(payload.message.includes('Organization: Apex Engineering'));
  assert.ok(payload.message.includes('Budget: ₹50,000 – ₹1,50,000'));
});
