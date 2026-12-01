export function normalizeTitle(title) {
  return title
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

export function validateTitle(title) {
  if (!title || title.trim().length === 0) {
    return { valid: false, error: 'Title is required' };
  }

  if (title.trim().length > 100) {
    return { valid: false, error: 'Title must be 100 characters or less' };
  }

  return { valid: true, error: '' };
}

export function isDuplicateTitle(title, existingItems, excludeId = null) {
  const normalized = normalizeTitle(title);

  return existingItems.some(item => {
    if (excludeId !== null && item.id === excludeId) {
      return false;
    }
    return normalizeTitle(item.title) === normalized;
  });
}

export function validateRating(rating) {
  if (rating === null) {
    return { valid: true, error: '' };
  }

  if (typeof rating !== 'number' || rating < 1 || rating > 5) {
    return { valid: false, error: 'Rating must be between 1 and 5' };
  }

  return { valid: true, error: '' };
}

export function validateReview(review) {
  if (typeof review !== 'string') {
    return { valid: false, error: 'Review must be a string' };
  }

  if (review.length > 500) {
    return { valid: false, error: 'Review must be 500 characters or less' };
  }

  return { valid: true, error: '' };
}

export function validateMovie(movie, existingItems = []) {
  const errors = {};

  const titleValidation = validateTitle(movie.title);
  if (!titleValidation.valid) {
    errors.title = titleValidation.error;
  } else if (isDuplicateTitle(movie.title, existingItems, movie.id)) {
    errors.title = 'That movie is already in your list';
  }

  const ratingValidation = validateRating(movie.rating);
  if (!ratingValidation.valid) {
    errors.rating = ratingValidation.error;
  }

  const reviewValidation = validateReview(movie.review);
  if (!reviewValidation.valid) {
    errors.review = reviewValidation.error;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}