import api from "./api";

export const createReview = async (ratingData) => {
    const response = await api.post("/reviews", ratingData);
    return response.data.id;
};

// Saves all barrier ratings of a review in one request (replaces existing ones atomically)
const saveBarrierRatings = (reviewId, ratings) =>
    api.put(`/barriersReviews/review/${reviewId}`, { ratings });

export const createBarrierReviews = async (barriersReviews, reviewId) => {
    if (barriersReviews.length === 0) return;
    await saveBarrierRatings(
        reviewId,
        barriersReviews.map(({ barrierId, rating }) => ({ barrierId, reviews: rating }))
    );
};

export const updateBarrierReviews = async (barriersReviews, reviewId) => {
    await saveBarrierRatings(
        reviewId,
        barriersReviews.map(({ barrierId, reviews }) => ({ barrierId, reviews: Number(reviews) }))
    );
};

export const uploadReviewPhotos = async (files, reviewId) => {
    const formData = new FormData();
    for (const file of files) {
        formData.append("files", file);
    }
    formData.append("reviewId", reviewId);
    await api.post("/file-upload", formData);
};

export const fetchReviewById = async (reviewId) => {
    const response = await api.get(`/reviews/reviewid/${reviewId}`);
    return response.data;
};

export const fetchBarrierRatings = async (reviewId) => {
    const response = await api.get(`/barriersReviews/review/${reviewId}`);
    return response.data;
};
