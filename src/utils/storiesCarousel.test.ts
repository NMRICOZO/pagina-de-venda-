import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatInstagramHandle,
  getAuthorizedCustomerName,
  getClampedRating,
  getNextStoryIndex,
  getPrevStoryIndex,
  hasRealReview,
  shouldShowVerifiedBadge,
  type StoryReviewItem,
} from './storiesCarousel';

const baseItem: StoryReviewItem = {
  id: 'story-1',
  photo: '/assets/aistudio/example.jpg',
  photoAlt: 'Sala decorada',
  instagramHandle: '@prof.camilamendes',
  postedAgo: '2 h',
  avatarInitials: 'CM',
  avatarBg: '#C62828',
  environmentLabel: 'Educação Infantil',
  reviewText: null,
  customerName: null,
  rating: null,
  verifiedPurchase: false,
  storyFooterTag: '@kitnatalencantado',
};

test('formats Instagram handles consistently with a single leading @', () => {
  assert.equal(formatInstagramHandle('prof.camila'), '@prof.camila');
  assert.equal(formatInstagramHandle('@prof.camila'), '@prof.camila');
  assert.equal(formatInstagramHandle('@@prof.camila'), '@prof.camila');
  assert.equal(formatInstagramHandle('   '), '@cliente');
});

test('treats empty or null reviewText safely without showing stale metadata', () => {
  assert.equal(hasRealReview(baseItem), false);
  assert.equal(getAuthorizedCustomerName(baseItem), null);
  assert.equal(getClampedRating(baseItem), null);
  assert.equal(shouldShowVerifiedBadge(baseItem), false);
});

test('renders review metadata when reviewText is present', () => {
  const realItem: StoryReviewItem = {
    ...baseItem,
    reviewText: 'O material facilitou muito a montagem do nosso mural.',
    customerName: 'Prof. Camila',
    rating: 5,
    verifiedPurchase: true,
  };

  assert.equal(hasRealReview(realItem), true);
  assert.equal(getAuthorizedCustomerName(realItem), 'Prof. Camila');
  assert.equal(getClampedRating(realItem), 5);
  assert.equal(shouldShowVerifiedBadge(realItem), true);
  assert.equal(getClampedRating({ ...realItem, rating: 7 }), null);
});

test('computes bounded previous and next story indices', () => {
  assert.equal(getNextStoryIndex(0, 8), 1);
  assert.equal(getNextStoryIndex(7, 8), 7);
  assert.equal(getPrevStoryIndex(0), 0);
  assert.equal(getPrevStoryIndex(4), 3);
});
