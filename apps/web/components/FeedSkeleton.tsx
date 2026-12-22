export function FeedSkeleton() {
  return (
    <div className="feed-slide" aria-label="Đang tải bảng tin video">
      <div className="video-stage shimmer">
        <div
          className="action-sidebar"
          style={{ pointerEvents: 'none' }}
          aria-hidden="true"
        >
          <div
            className="shimmer"
            style={{ width: 48, height: 48, borderRadius: 9999 }}
          />
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              className="shimmer"
              style={{ width: 40, height: 40, borderRadius: 9999 }}
            />
          ))}
        </div>

        <div
          className="info-overlay"
          style={{ pointerEvents: 'none' }}
          aria-hidden="true"
        >
          <div
            className="shimmer"
            style={{ width: '42%', height: 18, borderRadius: 6 }}
          />
          <div
            className="shimmer"
            style={{ width: '88%', height: 14, borderRadius: 6 }}
          />
          <div
            className="shimmer"
            style={{ width: '65%', height: 14, borderRadius: 6 }}
          />
          <div
            className="shimmer"
            style={{ width: '50%', height: 14, borderRadius: 6 }}
          />
        </div>
      </div>
    </div>
  );
}
