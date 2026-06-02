// Shared IntersectionObserver helpers. Each returns a cleanup function for useEffect.

// Plays the video while it is near the viewport (120px margin) and `playing` is true; otherwise pauses it.
export function playWhenInView(video, playing = true) {
  if (!video) return undefined;
  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && playing) video.play().catch(() => {});
      else video.pause();
    },
    { rootMargin: '120px' },
  );
  io.observe(video);
  return () => io.disconnect();
}

// Toggles the `.is-off` class while the element is off screen, which pauses the CSS marquee.
export function pauseWhenOffscreen(el) {
  if (!el) return undefined;
  const io = new IntersectionObserver(([entry]) => el.classList.toggle('is-off', !entry.isIntersecting));
  io.observe(el);
  return () => io.disconnect();
}
