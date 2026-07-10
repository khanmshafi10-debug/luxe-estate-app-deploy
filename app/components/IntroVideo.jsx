export default function IntroVideo() {
  return (
    <div className="site-intro" id="site-intro" aria-label="Opening video">
      <div className="intro-stage">
        <video
          className="intro-video"
          id="site-intro-video"
          autoPlay
          muted
          playsInline
          preload="metadata"
          disablePictureInPicture
          controlsList="nodownload noplaybackrate noremoteplayback"
        >
          <source
            src="/kling_20260515_Text_to_Video_Photoreali_2276_0.mp4"
            type="video/mp4"
          />
        </video>
      </div>
      <div className="intro-brand" aria-hidden="true">
        <div className="intro-logo">
          LUXE <span>Estate</span>
        </div>
        <div className="intro-line">
          <span></span>
        </div>
      </div>
      <button
        className="intro-enter"
        id="intro-enter"
        type="button"
        aria-label="Enter homepage"
      >
        Enter
      </button>
    </div>
  );
}
