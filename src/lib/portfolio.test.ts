import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, SKILL_GROUPS } from '../data/portfolio';
import {
  filterProjectsByCategory,
  filterSkillGroups,
  getAdjacentProjects,
  getProjectBySlug,
  parseProjectSlugFromPath,
  resolveActiveNavSection,
  resolveActiveTimelineIndex,
} from './portfolio';

test('filterProjectsByCategory returns all or category-filtered projects', () => {
  assert.equal(filterProjectsByCategory(PROJECTS, 'All').length, 6);
  assert.equal(filterProjectsByCategory(PROJECTS, 'Professional').length, 1);
  assert.equal(filterProjectsByCategory(PROJECTS, 'Personal').length, 2);
  assert.equal(filterProjectsByCategory(PROJECTS, 'Academic').length, 3);
});

test('filterSkillGroups isolates requested group or returns all five groups', () => {
  assert.equal(filterSkillGroups(SKILL_GROUPS, 'all').length, 5);
  const backend = filterSkillGroups(SKILL_GROUPS, 'backend');
  assert.equal(backend.length, 1);
  assert.equal(backend[0].label, 'Primary Backend Technologies');
  assert.ok(backend[0].items.includes('ASP.NET Core Web API'));
});

test('getProjectBySlug finds valid slugs case-insensitively and handles missing slugs', () => {
  const clientDesk = getProjectBySlug(PROJECTS, 'ClientDesk');
  assert.equal(clientDesk?.title, 'ClientDesk');
  const news = getProjectBySlug(PROJECTS, 'news-aggregator');
  assert.equal(news?.category, 'Academic');
  assert.equal(getProjectBySlug(PROJECTS, 'non-existent'), undefined);
  assert.equal(getProjectBySlug(PROJECTS, ''), undefined);
});

test('getAdjacentProjects returns previous and next bounds accurately across 6 projects', () => {
  const first = getAdjacentProjects(PROJECTS, 'clientdesk');
  assert.equal(first.previous, null);
  assert.equal(first.next?.slug, 'smarthms');

  const middle = getAdjacentProjects(PROJECTS, 'news-aggregator');
  assert.equal(middle.previous?.slug, 'competitor-relationship-intelligence');
  assert.equal(middle.next?.slug, 'flower-image-classification');

  const last = getAdjacentProjects(PROJECTS, 'goggles-management-system');
  assert.equal(last.previous?.slug, 'flower-image-classification');
  assert.equal(last.next, null);
});

test('parseProjectSlugFromPath extracts project slug cleanly', () => {
  assert.equal(parseProjectSlugFromPath('/projects/clientdesk'), 'clientdesk');
  assert.equal(parseProjectSlugFromPath('/projects/News-Aggregator/'), 'news-aggregator');
  assert.equal(parseProjectSlugFromPath('/'), null);
  assert.equal(parseProjectSlugFromPath('/about'), null);
});

test('resolveActiveTimelineIndex handles downward, upward, and hysteresis transitions without flicker', () => {
  assert.equal(resolveActiveTimelineIndex([0, 0], -1), -1);
  assert.equal(resolveActiveTimelineIndex([0.65, 0.1], -1), 0);
  // Hysteresis keeps index 0 when index 1 is within 0.06 margin
  assert.equal(resolveActiveTimelineIndex([0.42, 0.45], 0), 0);
  // Transitions cleanly down to index 1 when ratio delta exceeds hysteresis
  assert.equal(resolveActiveTimelineIndex([0.2, 0.6], 0), 1);
  // Transitions cleanly back up to index 0 when scrolling upward
  assert.equal(resolveActiveTimelineIndex([0.7, 0.25], 1), 0);
});

test('resolveActiveNavSection prioritizes top/bottom sentinels and closest visible section', () => {
  assert.equal(
    resolveActiveNavSection([], 'projects', { isAtTop: true, isAtBottom: false }),
    'home'
  );
  assert.equal(
    resolveActiveNavSection([], 'skills', { isAtTop: false, isAtBottom: true }),
    'contact'
  );
  assert.equal(
    resolveActiveNavSection(
      [
        { id: 'about', isIntersecting: true, intersectionRatio: 0.3, top: -220 },
        { id: 'experience', isIntersecting: true, intersectionRatio: 0.6, top: 90 },
      ],
      'about',
      { isAtTop: false, isAtBottom: false }
    ),
    'experience'
  );
});
