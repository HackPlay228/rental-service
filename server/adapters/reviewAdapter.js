const getBaseUrl = () => `${process.env.HOST}:${process.env.PORT || 5000}`;

const adaptReviewToClient = (review) => {
  const baseUrl = getBaseUrl();

const prepareUrl = (url) => {
  if (!url) {
    return null;
  }

  // уже полный URL
  if (url.startsWith('http')) {
    return url;
  }

  // если уже есть /static
  if (url.startsWith('/static/')) {
    return `${getBaseUrl()}${url}`;
  }

  // если просто имя файла
  return `${getBaseUrl()}/static/${url}`;
};

  return {
    id: String(review.id),
    comment: review.text,
    rating: parseFloat(review.rating),
    date:
      review.publishDate instanceof Date
        ? review.publishDate.toISOString()
        : new Date(review.publishDate).toISOString(),
    user: {
      name: review.author?.username || 'Unknown',
      avatarUrl: prepareUrl(review.author?.avatar || ''),
      isPro: review.author?.userType === 'pro',
    },
  };
};

export { adaptReviewToClient };
