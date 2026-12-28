import test from 'node:test';
import assert from 'node:assert/strict';
import {
  answerFromKnowledgeBase,
  buildMailtoHref,
  buildWhatsAppHref,
  computeLanguageBreakdown,
  filterItemsByCategory,
  isSafeHref,
} from './assistantMatcher';

test('isSafeHref allows safe web/mailto/relative URLs and blocks unsafe schemes', () => {
  assert.equal(isSafeHref('https://github.com/Kesh-2006-VNR'), true);
  assert.equal(isSafeHref('mailto:keshavans074@gmail.com'), true);
  assert.equal(isSafeHref('#projects'), true);
  assert.equal(isSafeHref('./Keshavan_S_Resume.pdf'), true);
  assert.equal(isSafeHref('javascript:alert(1)'), false);
  assert.equal(isSafeHref('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isSafeHref(''), false);
});

test('answerFromKnowledgeBase routes phone and WhatsApp questions to verified contact channels', () => {
  const reply = answerFromKnowledgeBase('What is Keshavan WhatsApp number?');
  assert.match(reply, /WhatsApp/i);
  assert.match(reply, /88705/);
  assert.match(reply, /keshavans074@gmail\.com/);
});

test('answerFromKnowledgeBase distinguishes implemented vs planned work for flagship projects', () => {
  const bot = answerFromKnowledgeBase('Tell me about KinestheticBot');
  assert.match(bot, /MediaPipe/);
  assert.match(bot, /Webots/);
  assert.match(bot, /Prototype/i);

  const aqua = answerFromKnowledgeBase('Explain Aqua Medics');
  assert.match(aqua, /not claimed as operational/i);
});

test('answerFromKnowledgeBase returns live GitHub repo count when supplied', () => {
  const reply = answerFromKnowledgeBase('Show GitHub repos', 11);
  assert.match(reply, /11 live public repositories/);
});

test('computeLanguageBreakdown aggregates real repo counts accurately', () => {
  const breakdown = computeLanguageBreakdown([
    {
      id: 1,
      name: 'a',
      description: null,
      htmlUrl: 'https://github.com/x/a',
      homepage: null,
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      hasPages: false,
      pushedAt: '',
      updatedAt: '',
      topics: [],
      pagesUrl: null,
    },
    {
      id: 2,
      name: 'b',
      description: null,
      htmlUrl: 'https://github.com/x/b',
      homepage: null,
      language: 'CSS',
      stars: 0,
      forks: 0,
      hasPages: false,
      pushedAt: '',
      updatedAt: '',
      topics: [],
      pagesUrl: null,
    },
    {
      id: 3,
      name: 'c',
      description: null,
      htmlUrl: 'https://github.com/x/c',
      homepage: null,
      language: 'CSS',
      stars: 0,
      forks: 0,
      hasPages: false,
      pushedAt: '',
      updatedAt: '',
      topics: [],
      pagesUrl: null,
    },
    {
      id: 4,
      name: 'd',
      description: null,
      htmlUrl: 'https://github.com/x/d',
      homepage: null,
      language: null,
      stars: 0,
      forks: 0,
      hasPages: false,
      pushedAt: '',
      updatedAt: '',
      topics: [],
      pagesUrl: null,
    },
  ]);

  assert.deepEqual(breakdown, [
    { language: 'CSS', count: 2 },
    { language: 'TypeScript', count: 1 },
  ]);
});

test('filterItemsByCategory filters correctly and preserves full list for All', () => {
  const sample = [
    { id: '1', filters: ['AI/ML', 'Robotics'] },
    { id: '2', filters: ['Web Development'] },
  ];
  assert.equal(filterItemsByCategory(sample, 'All').length, 2);
  assert.deepEqual(
    filterItemsByCategory(sample, 'Robotics').map((x) => x.id),
    ['1'],
  );
  assert.equal(filterItemsByCategory(sample, 'IoT').length, 0);
});

test('buildMailtoHref encodes subject and body properly', () => {
  const url = buildMailtoHref('Project Inquiry', 'Hello Keshavan!');
  assert.ok(url.startsWith('mailto:keshavans074@gmail.com?'));
  assert.ok(url.includes('subject=Project%20Inquiry'));
  assert.ok(url.includes('body=Hello%20Keshavan%21'));
});

test('buildWhatsAppHref builds a wa.me URL with encoded inquiry fields', () => {
  const url = buildWhatsAppHref(
    'Aarav',
    'aarav@example.com',
    'Project Collaboration',
    'Would love to build something together!',
  );
  assert.ok(url.startsWith('https://wa.me/918870582806?text='));
  assert.ok(url.includes('Name%3A%20Aarav'));
  assert.ok(url.includes('Email%3A%20aarav%40example.com'));
  assert.ok(url.includes('Subject%3A%20Project%20Collaboration'));
  assert.ok(url.includes('Would%20love%20to%20build%20something%20together!'));
});
