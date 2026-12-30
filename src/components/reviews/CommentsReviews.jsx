import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import {
  Star,
  MessageCircle,
  Send,
  Trash2,
  Pencil,
  UserRound,
  X,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

function CommentsReviews({ targetType, targetId }) {
  const { language } = useLanguage();
  const isKhmer = language === "km";
  const navigate = useNavigate();

  const [reviews, setReviews] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const storageKey = "cambodiaJourneyReviews";

  // Identify reviews belonging to this destination or article
  useEffect(() => {
    const loadData = () => {
      try {
        const allReviews = JSON.parse(localStorage.getItem(storageKey) || "[]");

        const savedUser = localStorage.getItem("cambodiaJourneyCurrentUser");

        setReviews(
          allReviews.filter(
            (review) =>
              review.targetType === targetType &&
              String(review.targetId) === String(targetId),
          ),
        );

        setCurrentUser(savedUser ? JSON.parse(savedUser) : null);
      } catch {
        setReviews([]);
        setCurrentUser(null);
      }
    };

    loadData();
  }, [targetType, targetId]);

  // Save reviews to localStorage
  const saveReviews = (updatedReviews) => {
    localStorage.setItem(storageKey, JSON.stringify(updatedReviews));

    setReviews(
      updatedReviews.filter(
        (review) =>
          review.targetType === targetType &&
          String(review.targetId) === String(targetId),
      ),
    );
  };

  const getUserId = (user) =>
    user?.id ? String(user.id) : user?.email?.toLowerCase();

  const isOwner = (review) =>
    currentUser && review.userId === getUserId(currentUser);

  // Submit a new review or update an existing one
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!currentUser) {
      navigate("/login");
      return;
    }

    if (!comment.trim()) {
      setError(
        isKhmer ? "សូមសរសេរមតិយោបល់របស់អ្នក។" : "Please write your review.",
      );
      return;
    }

    try {
      const allReviews = JSON.parse(localStorage.getItem(storageKey) || "[]");

      if (editingId) {
        const updatedReviews = allReviews.map((review) =>
          review.id === editingId && isOwner(review)
            ? {
                ...review,
                rating,
                comment: comment.trim(),
                updatedAt: new Date().toISOString(),
              }
            : review,
        );

        saveReviews(updatedReviews);
        setSuccess(
          isKhmer ? "បានកែប្រែមតិយោបល់!" : "Review updated successfully!",
        );
      } else {
        const newReview = {
          id: `${Date.now()}-${Math.random()}`,
          targetType,
          targetId: String(targetId),
          userId: getUserId(currentUser),
          userName: currentUser.name || "Traveler",
          profileImage: currentUser.profileImage || "",
          rating,
          comment: comment.trim(),
          createdAt: new Date().toISOString(),
        };

        const updatedReviews = [...allReviews, newReview];

        saveReviews(updatedReviews);
        setSuccess(
          isKhmer ? "បានបន្ថែមមតិយោបល់!" : "Review submitted successfully!",
        );
      }

      setComment("");
      setRating(5);
      setEditingId(null);
      setError("");
    } catch {
      setError(
        isKhmer
          ? "មិនអាចរក្សាទុកមតិយោបល់បានទេ។"
          : "Unable to save your review. Please try again.",
      );
    }
  };

  // Edit review
  const handleEdit = (review) => {
    if (!isOwner(review)) return;

    setEditingId(review.id);
    setRating(review.rating);
    setComment(review.comment);
    setError("");
    setSuccess("");

    document.getElementById("review-form")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingId(null);
    setComment("");
    setRating(5);
    setError("");
  };

  // Delete review
  const handleDelete = (reviewId) => {
    if (!isOwner(reviews.find((item) => item.id === reviewId))) return;

    const confirmed = window.confirm(
      isKhmer
        ? "តើអ្នកចង់លុបមតិយោបល់នេះមែនទេ?"
        : "Are you sure you want to delete this review?",
    );

    if (!confirmed) return;

    try {
      const allReviews = JSON.parse(localStorage.getItem(storageKey) || "[]");

      const updatedReviews = allReviews.filter(
        (review) =>
          review.id !== reviewId ||
          review.targetType !== targetType ||
          String(review.targetId) !== String(targetId),
      );

      saveReviews(updatedReviews);

      if (editingId === reviewId) {
        handleCancelEdit();
      }

      setSuccess(isKhmer ? "បានលុបមតិយោបល់!" : "Review deleted successfully!");
    } catch {
      setError(
        isKhmer ? "មិនអាចលុបមតិយោបល់បានទេ។" : "Unable to delete this review.",
      );
    }
  };

  const averageRating = reviews.length
    ? (
        reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length
      ).toFixed(1)
    : "0.0";

  const renderStars = (value, interactive = false) => (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={!interactive}
          onClick={() => interactive && setRating(star)}
          aria-label={`${star} stars`}
          className={
            interactive
              ? "cursor-pointer transition hover:scale-110"
              : "cursor-default"
          }
        >
          <Star
            size={interactive ? 27 : 16}
            fill={star <= value ? "#D7B982" : "none"}
            stroke={star <= value ? "#B18439" : "#C8CEC8"}
          />
        </button>
      ))}
    </div>
  );

  return (
    <section className="border-t border-[#E5E5DC] bg-white py-16 md:py-20">
      <div className="container">
        {/* SECTION HEADING */}
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-[3px] text-[#B18439]">
            {isKhmer ? "មតិយោបល់ពីអ្នកទេសចរ" : "TRAVELER FEEDBACK"}
          </span>

          <h2 className="mt-3 font-[Playfair_Display] text-3xl font-semibold text-[#24332B] md:text-4xl">
            {isKhmer ? "មតិយោបល់ និងការវាយតម្លៃ" : "Comments & Reviews"}
          </h2>

          <p className="mt-3 max-w-2xl leading-7 text-[#707A72]">
            {isKhmer
              ? "ចែករំលែកបទពិសោធន៍ និងមតិយោបល់របស់អ្នកជាមួយអ្នកទេសចរផ្សេងទៀត។"
              : "Share your experience and help other travelers discover more about Cambodia."}
          </p>
        </div>

        {/* RATING SUMMARY */}
        <div className="mb-10 grid gap-5 rounded-2xl border border-[#E9E8DF] bg-[#F8F7F2] p-6 sm:grid-cols-[180px_1fr] sm:items-center md:p-8">
          <div className="text-center sm:border-r sm:border-[#E1DFD5] sm:pr-6">
            <p className="font-[Playfair_Display] text-5xl font-bold text-[#234638]">
              {averageRating}
            </p>

            <div className="mt-3 flex justify-center">
              {renderStars(Math.round(Number(averageRating)))}
            </div>

            <p className="mt-3 text-sm text-[#707A72]">
              {reviews.length} {isKhmer ? "ការវាយតម្លៃ" : "Reviews"}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E5EDE4] text-[#234638]">
              <MessageCircle size={23} />
            </div>

            <div>
              <h3 className="font-semibold text-[#234638]">
                {isKhmer
                  ? "បទពិសោធន៍ពិតពីអ្នកទេសចរ"
                  : "Real Traveler Experiences"}
              </h3>

              <p className="mt-1 text-sm leading-6 text-[#707A72]">
                {isKhmer
                  ? "ការវាយតម្លៃរបស់អ្នកជួយឱ្យអ្នកដទៃរៀបចំដំណើរកម្សាន្តបានកាន់តែប្រសើរ។"
                  : "Your feedback helps other visitors plan a better trip."}
              </p>
            </div>
          </div>
        </div>

        {/* REVIEW FORM */}
        <div
          id="review-form"
          className="mb-12 rounded-2xl border border-[#E9E8DF] bg-[#F8F7F2] p-6 md:p-8"
        >
          <h3 className="font-[Playfair_Display] text-2xl font-semibold text-[#234638]">
            {editingId
              ? isKhmer
                ? "កែប្រែមតិយោបល់"
                : "Edit Your Review"
              : isKhmer
                ? "សរសេរមតិយោបល់"
                : "Write a Review"}
          </h3>

          {currentUser ? (
            <>
              <div className="mt-6 flex items-center gap-3">
                {currentUser.profileImage ? (
                  <img
                    src={currentUser.profileImage}
                    alt={currentUser.name}
                    className="h-11 w-11 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E5EDE4] text-[#234638]">
                    <UserRound size={22} />
                  </div>
                )}

                <div>
                  <p className="font-semibold text-[#24332B]">
                    {currentUser.name}
                  </p>
                  <p className="text-xs text-[#929B94]">
                    {isKhmer ? "សមាជិក" : "Logged-in member"}
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-6">
                <label className="text-sm font-semibold text-[#34483C]">
                  {isKhmer ? "ការវាយតម្លៃរបស់អ្នក" : "Your Rating"}
                </label>

                <div className="mt-3">{renderStars(rating, true)}</div>

                <p className="mt-2 text-xs text-[#929B94]">
                  {rating}/5 {isKhmer ? "ផ្កាយ" : "stars"}
                </p>

                <label
                  htmlFor="review-comment"
                  className="mb-2 mt-6 block text-sm font-semibold text-[#34483C]"
                >
                  {isKhmer ? "មតិយោបល់របស់អ្នក" : "Your Comment"}
                </label>

                <textarea
                  id="review-comment"
                  value={comment}
                  onChange={(event) => {
                    setComment(event.target.value);
                    setError("");
                    setSuccess("");
                  }}
                  rows={5}
                  maxLength={1000}
                  placeholder={
                    isKhmer
                      ? "ចែករំលែកបទពិសោធន៍របស់អ្នក..."
                      : "Share your experience..."
                  }
                  className="w-full resize-y rounded-xl border border-[#E0E3DA] bg-white p-4 text-sm text-[#34483C] outline-none transition placeholder:text-[#A0A79F] focus:border-[#234638] focus:ring-2 focus:ring-[#234638]/10"
                />

                <div className="mt-2 flex justify-between text-xs text-[#929B94]">
                  <span>
                    {isKhmer
                      ? "អតិបរមា 1000 តួអក្សរ"
                      : "Maximum 1,000 characters"}
                  </span>
                  <span>{comment.length}/1000</span>
                </div>

                {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

                {success && (
                  <p className="mt-3 text-sm font-medium text-[#315E35]">
                    {success}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#234638] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#183529]"
                  >
                    <Send size={17} />
                    {editingId
                      ? isKhmer
                        ? "រក្សាទុក"
                        : "Update Review"
                      : isKhmer
                        ? "ផ្ញើមតិយោបល់"
                        : "Submit Review"}
                  </button>

                  {editingId && (
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#D8DCCF] px-5 py-3 text-sm font-semibold text-[#536158] hover:bg-white"
                    >
                      <X size={17} />
                      {isKhmer ? "បោះបង់" : "Cancel"}
                    </button>
                  )}
                </div>
              </form>
            </>
          ) : (
            <div className="mt-5">
              <p className="text-sm leading-7 text-[#707A72]">
                {isKhmer
                  ? "សូមចូលគណនីដើម្បីសរសេរមតិយោបល់ និងវាយតម្លៃ។"
                  : "Please log in to write a comment and rate this place."}
              </p>

              <button
                type="button"
                onClick={() => navigate("/login")}
                className="mt-4 rounded-lg bg-[#234638] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#183529]"
              >
                {isKhmer ? "ចូលគណនី" : "Login to Review"}
              </button>
            </div>
          )}
        </div>

        {/* REVIEW LIST */}
        <div>
          <div className="mb-6 flex items-center justify-between gap-4">
            <h3 className="font-[Playfair_Display] text-2xl font-semibold text-[#24332B]">
              {isKhmer ? "ការវាយតម្លៃទាំងអស់" : "All Reviews"}
            </h3>

            <span className="text-sm text-[#929B94]">
              {reviews.length} {isKhmer ? "មតិយោបល់" : "reviews"}
            </span>
          </div>

          {reviews.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D8DCCF] bg-[#F8F7F2] px-6 py-12 text-center">
              <MessageCircle size={35} className="mx-auto text-[#A6B2A5]" />

              <h4 className="mt-4 font-semibold text-[#234638]">
                {isKhmer ? "មិនទាន់មានមតិយោបល់ទេ" : "No Reviews Yet"}
              </h4>

              <p className="mt-2 text-sm text-[#929B94]">
                {isKhmer
                  ? "ក្លាយជាអ្នកដំបូងដែលចែករំលែកបទពិសោធន៍។"
                  : "Be the first to share your experience."}
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {[...reviews]
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                .map((review) => (
                  <article
                    key={review.id}
                    className="rounded-2xl border border-[#E9E8DF] bg-white p-6 transition hover:shadow-sm md:p-7"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex min-w-0 items-center gap-3">
                        {review.profileImage ? (
                          <img
                            src={review.profileImage}
                            alt={review.userName}
                            className="h-12 w-12 shrink-0 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E5EDE4] text-[#234638]">
                            <UserRound size={23} />
                          </div>
                        )}

                        <div className="min-w-0">
                          <h4 className="truncate font-semibold text-[#24332B]">
                            {review.userName}
                          </h4>

                          <p className="mt-1 text-xs text-[#929B94]">
                            {new Date(review.createdAt).toLocaleDateString(
                              isKhmer ? "km-KH" : "en-US",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              },
                            )}
                            {review.updatedAt &&
                              (isKhmer ? " · បានកែប្រែ" : " · Edited")}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        {renderStars(review.rating)}
                      </div>
                    </div>

                    <p className="mt-5 whitespace-pre-wrap break-words text-sm leading-8 text-[#606A63]">
                      {review.comment}
                    </p>

                    {isOwner(review) && (
                      <div className="mt-5 flex flex-wrap gap-4 border-t border-[#EEEEEA] pt-4">
                        <button
                          type="button"
                          onClick={() => handleEdit(review)}
                          className="inline-flex items-center gap-2 text-xs font-semibold text-[#234638] hover:text-[#B18439]"
                        >
                          <Pencil size={15} />
                          {isKhmer ? "កែប្រែ" : "Edit"}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(review.id)}
                          className="inline-flex items-center gap-2 text-xs font-semibold text-red-600 hover:text-red-800"
                        >
                          <Trash2 size={15} />
                          {isKhmer ? "លុប" : "Delete"}
                        </button>
                      </div>
                    )}
                  </article>
                ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default CommentsReviews;
