// ---------- Sorting ----------

export function sortByCreatedAtDesc(items) {
  return [...items].sort((a, b) => b.createdAt - a.createdAt);
}

export function sortByTitleAsc(items) {
  return [...items].sort((a, b) =>
    a.title.toLowerCase().localeCompare(b.title.toLowerCase())
  );
}

// null ratings go to the end
export function sortByRatingDesc(items) {
  return [...items].sort((a, b) => {
    if (a.rating === null && b.rating === null) return 0;
    if (a.rating === null) return 1;
    if (b.rating === null) return -1;
    return b.rating - a.rating;
  });
}

export function sortItems(items, sortKey) {
  switch (sortKey) {
    case 'titleAsc':
      return sortByTitleAsc(items);
    case 'ratingDesc':
      return sortByRatingDesc(items);
    case 'createdAtDesc':
    default:
      return sortByCreatedAtDesc(items);
  }
}

// ---------- Filtering ----------

export function filterByWatched(items, filterWatched) {
  if (filterWatched === 'watched') {
    return items.filter(item => item.watched === true);
  } else if (filterWatched === 'unwatched') {
    return items.filter(item => item.watched === false);
  }
  return items; // 'all'
}

// treats null rating as 0
export function filterByMinRating(items, minRating) {
  if (minRating === 0) {
    return items;
  }

  return items.filter(item => {
    const rating = item.rating === null ? 0 : item.rating;
    return rating >= minRating;
  });
}

// ---------- Combine ----------

export function applyFiltersAndSort(items, { sortKey, filterWatched, filterMinRating }) {
  let result = items;

  // Apply filters first
  result = filterByWatched(result, filterWatched);
  result = filterByMinRating(result, filterMinRating);

  // Then sort
  result = sortItems(result, sortKey);

  return result;
}