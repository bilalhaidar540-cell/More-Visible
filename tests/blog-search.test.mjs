import { test } from 'node:test';
import assert from 'node:assert/strict';
import { blogPosts } from '../data/blog.ts';
import { filterBlogPosts } from '../lib/blog-search.ts';

const search = (query, category = 'All') => filterBlogPosts(blogPosts, query, category);

test('empty and whitespace queries show all posts', () => {
  assert.equal(search('').length, blogPosts.length);
  assert.equal(search('   ').length, blogPosts.length);
});

test('matches title and tags case-insensitively', () => {
  assert.ok(search('COMPLETE GUIDE').some((p) => p.slug === 'what-is-seo-complete-guide'));
  assert.ok(search('fundamentals').some((p) => p.slug === 'what-is-seo-complete-guide'));
});

test('all search terms and the selected category must match', () => {
  assert.ok(search('seo guide', 'SEO').some((p) => p.slug === 'what-is-seo-complete-guide'));
  assert.equal(search('seo guide', 'AI').some((p) => p.slug === 'what-is-seo-complete-guide'), false);
  assert.equal(search('complete nonexistentkeyword').length, 0);
  assert.ok(search('', 'SEO').every((p) => p.category === 'SEO'));
});

test('unmatched queries return no results and clearing restores results', () => {
  assert.equal(search('zzzz-no-such-blog').length, 0);
  assert.equal(search('').length, blogPosts.length);
});
