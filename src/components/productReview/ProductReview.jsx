import { useState, useMemo, useEffect } from "react"
import { motion, AnimatePresence, useReducedMotion } from "motion/react"
import { post, put, del } from "../../api/client"
import { useAuthStore } from "../../store/authStore"
import { useApiQuery } from "../../api/adapter"
import { useQueryClient } from "@tanstack/react-query"
import { FiStar, FiX, FiSend, FiMessageSquare, FiEdit3, FiThumbsUp, FiFilter, FiTrash2, FiAlertTriangle, FiUserCheck, FiLogIn, FiBarChart2, FiRefreshCw } from "react-icons/fi"
import MainLoader from "../loaders/mainLoader"
import { NoReviews, SignInRequired } from "../illustrations"

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric", month: "short", day: "numeric",
  })
}

function RatingBars({ distribution, totalReviews, selectedStarFilter, onSelectStarFilter }) {
  const levels = [5, 4, 3, 2, 1]
  const reduce = useReducedMotion()
  return (
    <div className="space-y-2">
      {levels.map((star) => {
        const count = distribution?.[star] || 0
        const pct = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0
        const isSelected = selectedStarFilter === star
        return (
          <button key={star} onClick={() => onSelectStarFilter(isSelected ? null : star)}
            className={`w-full flex items-center gap-3 text-xs py-0.5 rounded-lg transition-colors ${isSelected ? "bg-gray-100" : "hover:bg-gray-50"}`}>
            <span className="w-4 text-gray-600 font-medium">{star}</span>
            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
              <motion.div initial={reduce ? false : { width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: reduce ? 0 : 0.7, ease: "easeOut", delay: reduce ? 0 : (5 - star) * 0.07 }}
                className={`h-full rounded-full ${isSelected ? "bg-red-600" : "bg-amber-400"}`} />
            </div>
            <span className="w-8 text-right text-gray-400">{count}</span>
          </button>
        )
      })}
    </div>
  )
}

function ReviewCard({ review, index }) {
  const [helpfulCount, setHelpfulCount] = useState(review.helpful || 0)
  const [hasLiked, setHasLiked] = useState(false)
  const name = review.customer?.fullName || "Verified Buyer"
  const initial = name.charAt(0).toUpperCase()

  const handleHelpful = () => {
    if (hasLiked) { setHelpfulCount(h => Math.max(0, h - 1)); setHasLiked(false) }
    else { setHelpfulCount(h => h + 1); setHasLiked(true) }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: index * 0.05 }}
      className="bg-white rounded-2xl border border-gray-200/70 p-4">
      <div className="flex items-start gap-4">
        <div className="w-9 h-9 rounded-full bg-gray-100 text-gray-700 text-sm font-semibold flex items-center justify-center shrink-0">
          {initial}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-medium text-gray-900">{name}</h4>
              {review.isVerifiedPurchase && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-green-700 bg-gray-100 ring-1 ring-gray-200/60 px-2 py-0.5 rounded-full">
                  <FiUserCheck className="w-3 h-3 text-green-600" /> Verified
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <FiStar key={i} className={`w-3.5 h-3.5 ${i < review.rating ? "text-amber-400 fill-current" : "text-gray-200"}`} />
              ))}
            </div>
            <span className="text-xs text-gray-400">{formatDate(review.createdAt)}</span>
          </div>
          {review.title && <h5 className="text-sm font-semibold text-gray-900 mt-2">{review.title}</h5>}
          {review.description && <p className="text-sm text-gray-700 mt-1 leading-relaxed break-words">{review.description}</p>}
          <div className="flex items-center gap-4 mt-3">
            <button onClick={handleHelpful}
              className={`inline-flex items-center gap-1.5 text-xs ${hasLiked ? "text-red-600" : "text-gray-500 hover:text-gray-900"}`}>
              <FiThumbsUp className={`w-3.5 h-3.5 ${hasLiked ? "fill-current" : ""}`} />
              <span>Helpful</span>
              {helpfulCount > 0 && <span>{helpfulCount}</span>}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function ReviewSection({ productId, onClose, modal = true }) {
  const queryClient = useQueryClient()
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)

  const [page, setPage] = useState(1)
  const [sort, setSort] = useState("newest")
  const [starFilter, setStarFilter] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [formRating, setFormRating] = useState(5)
  const [formTitle, setFormTitle] = useState("")
  const [formDescription, setFormDescription] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")

  const { data, isLoading } = useApiQuery(`/reviews/product/${productId}`, { page, limit: 10, sort })
  const { data: allReviewsData } = useApiQuery(`/reviews/product/${productId}`, { limit: 1000, sort })
  const { data: myReviews } = useApiQuery("/reviews/mine", null, { enabled: isAuthenticated })

  const rawReviews = data?.reviews || []
  const pagination = data?.pagination || {}
  const allReviews = allReviewsData?.reviews || []

  const reviews = useMemo(() => {
    if (!starFilter) return rawReviews
    return rawReviews.filter(r => Math.round(r.rating) === starFilter)
  }, [rawReviews, starFilter])

  const stats = useMemo(() => {
    const total = allReviews.length
    if (total === 0) return { averageRating: 0, totalReviews: 0, distribution: {} }
    const sum = allReviews.reduce((acc, r) => acc + (r.rating || 0), 0)
    const distribution = {}
    allReviews.forEach(r => { const s = Math.round(r.rating || 0); distribution[s] = (distribution[s] || 0) + 1 })
    return { averageRating: sum / total, totalReviews: total, distribution }
  }, [allReviews])

  const existingReview = useMemo(
    () => myReviews?.find(r => r.product?._id === productId || r.product === productId) || null,
    [myReviews, productId],
  )

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: [`/reviews/product/${productId}`] })
    queryClient.invalidateQueries({ queryKey: ["/reviews/mine"] })
  }

  const resetForm = () => { setFormRating(5); setFormTitle(""); setFormDescription(""); setSubmitError("") }

  const openEdit = () => {
    if (existingReview) { setFormRating(existingReview.rating); setFormTitle(existingReview.title || ""); setFormDescription(existingReview.description || "") }
    setSubmitError(""); setShowForm(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault(); setSubmitting(true); setSubmitError("")
    try {
      const payload = { rating: formRating, title: formTitle.trim() || undefined, description: formDescription.trim() || undefined }
      if (existingReview) await put(`/reviews/${existingReview._id}`, payload)
      else await post("/reviews", { ...payload, productId })
      resetForm(); setShowForm(false); invalidate()
    } catch (err) { setSubmitError(err.response?.data?.message || "Failed to submit review") }
    finally { setSubmitting(false) }
  }

  const handleDelete = async () => {
    try { await del(`/reviews/${existingReview._id}`); setShowConfirm(false); invalidate() } catch {}
  }

  useEffect(() => {
    if (modal) {
      document.body.style.overflow = "hidden"
      return () => { document.body.style.overflow = "" }
    }
  }, [modal])

  const reviewsContent = (
    <div className={modal ? "space-y-6" : "space-y-6"}>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center p-6 soft-card rounded-3xl">
        <div className="md:col-span-5 flex flex-col items-center justify-center text-center p-4 border-b md:border-b-0 md:border-r border-gray-200/70">
          <span className="text-5xl font-semibold text-gray-900 tracking-tight leading-none mb-2">
            {stats.averageRating?.toFixed(1) || "0.0"}
          </span>
          <div className="flex items-center gap-1 mb-1">
            {[...Array(5)].map((_, i) => (
              <FiStar key={i} className={`w-4 h-4 ${i < Math.round(stats.averageRating || 0) ? "text-amber-400 fill-current" : "text-gray-200"}`} />
            ))}
          </div>
          <p className="text-xs font-medium text-gray-400 mt-1">Based on {stats.totalReviews || 0} customer reviews</p>
          {isAuthenticated && (
            <div className="mt-4 w-full">
              {existingReview ? (
                <div className="flex items-center justify-center gap-2">
                  <button onClick={openEdit} className="soft-btn soft-btn-primary soft-btn-sm flex items-center justify-center gap-1.5">
                    <FiEdit3 className="w-3.5 h-3.5" /> Edit Review
                  </button>
                  <button onClick={() => setShowConfirm(true)} className="soft-btn soft-btn-ghost soft-btn-sm text-red-600 flex items-center justify-center gap-1">
                    <FiTrash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button onClick={openEdit} className="soft-btn soft-btn-primary w-full flex items-center justify-center gap-2 active:scale-[0.98]">
                  <FiEdit3 className="w-3.5 h-3.5" /> Write a Customer Review
                </button>
              )}
            </div>
          )}
        </div>
        <div className="md:col-span-7">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-2">
            <span className="soft-icon-tile soft-icon-tile-sm"><FiBarChart2 className="w-4 h-4" /></span>Rating Breakdown {starFilter && <span className="text-red-600 ml-1">(Filtered by {starFilter}★)</span>}
          </p>
          <RatingBars distribution={stats.distribution} totalReviews={stats.totalReviews || 0}
            selectedStarFilter={starFilter} onSelectStarFilter={setStarFilter} />
          {starFilter && (
            <button onClick={() => setStarFilter(null)} className="mt-3 text-xs font-semibold text-red-600 hover:text-red-700 flex items-center gap-1">
              Clear star filter
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {showConfirm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="soft-card rounded-3xl p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="soft-icon-tile soft-icon-tile-sm flex-shrink-0">
                  <FiAlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-900">Delete your product review?</p>
                  <p className="text-[11px] text-gray-500">This action will permanently remove your feedback.</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setShowConfirm(false)} className="soft-btn soft-btn-ghost soft-btn-sm">Cancel</button>
                <button onClick={handleDelete} className="soft-btn soft-btn-primary soft-btn-sm flex items-center gap-1">
                  <FiTrash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {reviews.length > 0 && (
        <div className="flex items-center justify-between flex-wrap gap-3 pb-2 border-b border-gray-200/70">
          <div className="flex items-center gap-2">
            <FiFilter className="w-3.5 h-3.5 text-red-500" />
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Sort Reviews</span>
          </div>
          <div className="flex items-center gap-1.5">
            {["newest", "oldest"].map((opt) => (
              <button key={opt} onClick={() => { setSort(opt); setPage(1) }}
                className={`text-xs px-3 py-1.5 rounded-xl font-semibold transition-all ${sort === opt ? "soft-chip soft-chip-active" : "soft-chip"}`}>
                {opt.charAt(0).toUpperCase() + opt.slice(1)}
              </button>
            ))}
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="h-40 flex items-center justify-center"><MainLoader /></div>
      ) : reviews.length === 0 ? (
        <div className="soft-card rounded-3xl px-6 py-12 flex flex-col items-center text-center">
          <div className="mx-auto mb-4 flex items-center justify-center">
            {!isAuthenticated && !starFilter ? <SignInRequired size={150} /> : <NoReviews size={150} />}
          </div>
          <p className="text-gray-900 font-semibold text-base">No Reviews Found</p>
          <p className="text-sm text-gray-500 mt-1 max-w-xs mx-auto">
            {starFilter ? `No ${starFilter}-star reviews available for this product.`
              : isAuthenticated ? "Be the first verified buyer to share your feedback!"
              : "Sign in to leave a review and share your experience."}
          </p>
          {starFilter && <button onClick={() => setStarFilter(null)} className="soft-btn soft-btn-secondary soft-btn-sm mt-4"><FiRefreshCw className="w-3.5 h-3.5" />Clear Star Filter</button>}
          {!isAuthenticated && !starFilter && (
            <a href="/signin" className="soft-btn soft-btn-primary mt-4">
              <FiLogIn className="w-3.5 h-3.5" /> Sign in to Review
            </a>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {reviews.map((review, i) => (
              <ReviewCard key={review._id} review={review} index={i} />
            ))}
          </AnimatePresence>
          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-6">
              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((p) => (
                <button key={p} onClick={() => setPage(p)}
                  className={`w-9 h-9 text-xs font-semibold rounded-full transition-all ${page === p ? "bg-red-600 text-white shadow-soft-red" : "bg-white text-gray-600 ring-1 ring-gray-200/60 hover:ring-red-200 hover:text-red-600 shadow-soft-xs"}`}>
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )

  if (modal) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-start justify-center"
      >
        <div onClick={onClose} className="fixed inset-0 bg-black/50" />
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative w-full max-w-2xl mx-4 mt-8 mb-8 bg-gray-100 rounded-3xl shadow-soft-lg ring-1 ring-gray-200/60 flex flex-col max-h-[calc(100vh-4rem)]"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200/70">
            <h2 className="soft-section-title text-lg font-semibold text-gray-900"><span className="soft-icon-tile soft-icon-tile-sm"><FiMessageSquare className="w-4 h-4" /></span>Customer Reviews</h2>
            <button onClick={onClose} className="soft-icon-btn w-8 h-8 flex items-center justify-center text-gray-500 hover:text-red-600">
              <FiX className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
            {reviewsContent}
          </div>
        </motion.div>
        <AnimatePresence>
          {showForm && (
            <>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                onClick={() => { resetForm(); setShowForm(false) }} className="fixed inset-0 bg-black/40 z-50" />
              <motion.div initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="fixed inset-x-4 top-[10%] max-w-lg mx-auto bg-white rounded-3xl shadow-soft-lg z-[60] overflow-hidden ring-1 ring-gray-200/60">
                <div className="bg-white border-b border-gray-200/70 px-6 py-4 flex items-center justify-between">
                  <h3 className="text-base font-semibold text-gray-900 flex items-center gap-2">
                    <span className="soft-icon-tile soft-icon-tile-sm"><FiEdit3 className="w-4 h-4" /></span>
                    {existingReview ? "Edit Your Review" : "Write a Product Review"}
                  </h3>
                  <button onClick={() => { resetForm(); setShowForm(false) }} className="soft-icon-btn w-7 h-7 flex items-center justify-center text-gray-500 hover:text-red-600">
                    <FiX className="w-4 h-4" />
                  </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2 block flex items-center gap-1.5">
                      <FiStar className="w-3.5 h-3.5 text-amber-400" /> Overall Rating
                    </label>
                    <div className="flex items-center gap-1.5">
                      {[...Array(5)].map((_, i) => (
                        <button key={i} type="button" onClick={() => setFormRating(i + 1)} className="p-1 hover:scale-125 active:scale-95 transition-transform">
                          <FiStar className={`w-7 h-7 transition-colors ${i < formRating ? "text-amber-400 fill-current" : "text-gray-300 hover:text-amber-300"}`} />
                        </button>
                      ))}
                      <span className="ml-3 text-xs font-semibold text-gray-900 bg-gray-100 ring-1 ring-amber-200 px-2.5 py-1 rounded-full">
                        {formRating === 1 ? "1 ★ - Poor" : formRating === 2 ? "2 ★ - Fair" : formRating === 3 ? "3 ★ - Good" : formRating === 4 ? "4 ★ - Great" : "5 ★ - Excellent"}
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5 block">Headline <span className="text-gray-400 font-normal">(optional)</span></label>
                    <input value={formTitle} onChange={(e) => setFormTitle(e.target.value)} placeholder="E.g. Excellent quality & fast delivery!"
                      className="soft-input text-xs font-medium" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5 block">Review Details <span className="text-gray-400 font-normal">(optional)</span></label>
                    <textarea value={formDescription} onChange={(e) => setFormDescription(e.target.value)} placeholder="Share specific details about fit, comfort, quality, or material..."
                      rows={4} className="soft-input h-auto py-3 text-xs font-medium resize-none" />
                  </div>
                  {submitError && <p className="text-xs text-red-600 bg-red-50 ring-1 ring-red-200 px-3.5 py-2 rounded-2xl flex items-center gap-2 font-medium">
                    <FiX className="w-3.5 h-3.5 flex-shrink-0" /> {submitError}
                  </p>}
                  <button type="submit" disabled={submitting}
                    className="soft-btn soft-btn-primary soft-btn-lg w-full disabled:opacity-60 flex items-center justify-center gap-2">
                    {submitting ? <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      : <><FiSend className="w-3.5 h-3.5" /> {existingReview ? "Update Review" : "Publish Review"}</>}
                  </button>
                </form>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.div>
    )
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-10 items-start">
        <div className="space-y-6 lg:col-span-2">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 pb-4 border-b border-gray-200/70">
          <div className="flex flex-col items-center sm:items-start shrink-0">
            <span className="text-5xl font-semibold text-gray-900 tracking-tight leading-none">
              {stats.averageRating?.toFixed(1) || "0.0"}
            </span>
            <div className="flex gap-1 mt-2">
              {[...Array(5)].map((_, i) => (
                <FiStar key={i} className={`w-4 h-4 ${i < Math.round(stats.averageRating || 0) ? "text-amber-400 fill-current" : "text-gray-200"}`} />
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-1.5">{stats.totalReviews || 0} reviews</p>
          </div>
          <div className="flex-1 w-full">
            <RatingBars distribution={stats.distribution} totalReviews={stats.totalReviews || 0}
              selectedStarFilter={starFilter} onSelectStarFilter={setStarFilter} />
            {starFilter && (
              <button onClick={() => setStarFilter(null)} className="mt-2 text-xs font-medium text-red-600 hover:underline">
                Clear star filter
              </button>
            )}
          </div>
        </div>

        {!showForm && isAuthenticated && (
          <div className="flex items-center gap-2">
            {existingReview ? (
              <>
                <button onClick={openEdit} className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-50 w-full sm:w-auto justify-center">
                  <FiEdit3 className="w-3.5 h-3.5" /> Edit your review
                </button>
                <button onClick={() => setShowConfirm(true)} className="p-2 rounded-full text-gray-500 hover:text-red-600 hover:bg-gray-50">
                  <FiTrash2 className="w-3.5 h-3.5" />
                </button>
              </>
            ) : (
              <button onClick={openEdit} className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-50 w-full sm:w-auto justify-center">
                <FiEdit3 className="w-3.5 h-3.5" /> Write a review
              </button>
            )}
          </div>
        )}

        {showForm && (
          <div className="bg-white rounded-2xl border border-gray-200/70 p-5 sm:p-7">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-gray-900 flex items-center gap-2">
                <FiEdit3 className="w-4 h-4" />
                {existingReview ? "Edit Your Review" : "Write a Product Review"}
              </h3>
              <button onClick={() => { resetForm(); setShowForm(false) }} className="soft-icon-btn shadow-none hover:shadow-none w-7 h-7 flex items-center justify-center text-gray-500 hover:text-red-600">
                <FiX className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2 block flex items-center gap-1.5">
                  <FiStar className="w-3.5 h-3.5 text-amber-400" /> Overall Rating
                </label>
                <div className="flex items-center gap-1.5">
                  {[...Array(5)].map((_, i) => (
                    <button key={i} type="button" onClick={() => setFormRating(i + 1)} className="p-1 hover:scale-125 active:scale-95 transition-transform">
                      <FiStar className={`w-7 h-7 transition-colors ${i < formRating ? "text-amber-400 fill-current" : "text-gray-300 hover:text-amber-300"}`} />
                    </button>
                  ))}
                  <span className="ml-3 text-xs font-semibold text-gray-900 bg-gray-100 ring-1 ring-amber-200 px-2.5 py-1 rounded-full">
                    {formRating === 1 ? "1 ★ - Poor" : formRating === 2 ? "2 ★ - Fair" : formRating === 3 ? "3 ★ - Good" : formRating === 4 ? "4 ★ - Great" : "5 ★ - Excellent"}
                  </span>
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5 block">Headline <span className="text-gray-400 font-normal">(optional)</span></label>
                <input value={formTitle} onChange={(e) => setFormTitle(e.target.value)} placeholder="E.g. Excellent quality & fast delivery!"
                  className="soft-input shadow-none focus:shadow-none text-xs font-medium" />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5 block">Review Details <span className="text-gray-400 font-normal">(optional)</span></label>
                <textarea value={formDescription} onChange={(e) => setFormDescription(e.target.value)} placeholder="Share specific details about fit, comfort, quality, or material..."
                  rows={4} className="soft-input shadow-none focus:shadow-none h-auto py-3 text-xs font-medium resize-none" />
              </div>
              {submitError && <p className="text-xs text-red-600 bg-red-50 ring-1 ring-red-200 px-3.5 py-2 rounded-2xl flex items-center gap-2 font-medium">
                <FiX className="w-3.5 h-3.5 flex-shrink-0" /> {submitError}
              </p>}
              <button type="submit" disabled={submitting}
                className="soft-btn soft-btn-primary shadow-none hover:shadow-none soft-btn-lg w-full disabled:opacity-60 flex items-center justify-center gap-2">
                {submitting ? <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  : <><FiSend className="w-3.5 h-3.5" /> {existingReview ? "Update Review" : "Publish Review"}</>}
              </button>
            </form>
          </div>
        )}

        <AnimatePresence>
          {showConfirm && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <div className="bg-white rounded-2xl border border-gray-200/70 p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0">
                    <FiAlertTriangle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-900">Delete your product review?</p>
                    <p className="text-[11px] text-gray-500">This action will permanently remove your feedback.</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setShowConfirm(false)} className="soft-btn soft-btn-ghost shadow-none hover:shadow-none border border-gray-200 soft-btn-sm">Cancel</button>
                  <button onClick={handleDelete} className="soft-btn soft-btn-primary shadow-none hover:shadow-none soft-btn-sm flex items-center gap-1">
                    <FiTrash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </div>

        <div className="lg:col-span-3">
          {reviews.length > 0 && (
            <div className="flex items-center justify-between flex-wrap gap-3 pb-4 mb-4 border-b border-gray-200/70">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-gray-500">Sort Reviews</span>
              </div>
              <div className="flex items-center gap-1.5">
                {["newest", "oldest"].map((opt) => (
                  <button key={opt} onClick={() => { setSort(opt); setPage(1) }}
                    className={`rounded-full px-3 py-1 text-xs border ${sort === opt ? "border-gray-900 text-gray-900" : "border-gray-200 text-gray-500"}`}>
                    {opt.charAt(0).toUpperCase() + opt.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          )}

          {isLoading ? (
            <div className="h-40 flex items-center justify-center"><MainLoader /></div>
          ) : reviews.length === 0 ? (
            <div className="flex flex-col items-center text-center py-10">
              <div className="mx-auto mb-4 flex items-center justify-center">
                {!isAuthenticated && !starFilter ? <SignInRequired size={120} /> : <NoReviews size={120} />}
              </div>
              <p className="text-gray-900 font-semibold text-base">No Reviews Found</p>
              <p className="text-sm text-gray-500 mt-1 max-w-xs mx-auto">
                {starFilter ? `No ${starFilter}-star reviews available for this product.`
                  : isAuthenticated ? "Be the first verified buyer to share your feedback!"
                  : "Sign in to leave a review and share your experience."}
              </p>
              {starFilter && <button onClick={() => setStarFilter(null)} className="soft-btn soft-btn-secondary shadow-none soft-btn-sm mt-4"><FiRefreshCw className="w-3.5 h-3.5" />Clear Star Filter</button>}
              {!isAuthenticated && !starFilter && (
                <a href="/signin" className="soft-btn soft-btn-primary shadow-none hover:shadow-none mt-4">
                  <FiLogIn className="w-3.5 h-3.5" /> Sign in to Review
                </a>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {reviews.map((review, i) => (
                  <ReviewCard key={review._id} review={review} index={i} />
                ))}
              </AnimatePresence>
              {pagination.totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 pt-4">
                  {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((p) => (
                    <button key={p} onClick={() => setPage(p)}
                      className={`w-9 h-9 text-xs font-semibold rounded-full transition-all ${page === p ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-100"}`}>
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
