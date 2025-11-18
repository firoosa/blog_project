function Hero() {
  return (
    <>
      <style>{`
        .tech-hero {
          min-height: 480px;
          background: linear-gradient(rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.4) 100%),
                      url('data:image/jpeg;base64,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');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
//           border-radius: 12px;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          align-items: flex-start;
          justify-content: flex-end;
          padding: 2.5rem;
          margin: ;
          width: 100%;
          box-sizing: border-box;
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          text-align: left;
        }

        .hero-title {
          color: white;
          font-size: 2.25rem;
          font-weight: 900;
          line-height: 1.2;
          letter-spacing: -0.033em;
          margin: 0;
        }

        .hero-subtitle {
          color: white;
          font-size: 0.875rem;
          font-weight: 400;
          line-height: 1.5;
          margin: 0;
        }

        .btn-read-more-hero {
          min-width: 84px;
          height: 40px;
          background: #135bec;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 0 1rem;
          font-size: 0.875rem;
          font-weight: 700;
          letter-spacing: 0.015em;
          cursor: pointer;
          transition: all 0.2s;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .btn-read-more-hero:hover {
          background: #0f4fc7;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(19, 91, 236, 0.4);
        }

        .btn-read-more-hero span {
          white-space: nowrap;
        }

        @media (min-width: 480px) {
          .tech-hero {
            padding: 2.5rem;
            gap: 2rem;
          }
          .hero-title {
            font-size: 3rem;
          }
          .hero-subtitle {
            font-size: 1rem;
          }
          .btn-read-more-hero {
            height: 48px;
            padding: 0 1.25rem;
            font-size: 1rem;
          }
        }
      `}</style>
      <div className="tech-hero">
        <div className="hero-content">
          <h1 className="hero-title">
            The Future of Tech: Trends and Innovations
          </h1>
          <h2 className="hero-subtitle">
            Explore the latest advancements in technology, from AI and machine learning to blockchain and cybersecurity. Stay ahead of the curve with in-depth analysis and expert opinions.
          </h2>
        </div>
        <a href="#" className="btn-read-more-hero">
          <span>Read More</span>
        </a>
      </div>
    </>
  )
}

export default Hero
