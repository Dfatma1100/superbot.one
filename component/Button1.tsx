import React from 'react';

const MovingBorderButton = ({ 
  text = "Connect for your free demo now!",
  href = "/in/request-a-demo",
  onClick = null 
}) => {
  const handleClick = (e) => {
    if (onClick) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <>
      <style>{`
        @keyframes rotate-border {
          0% {
            stroke-dashoffset: 1000;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }

        @keyframes glow-pulse {
          0%, 100% {
            filter: drop-shadow(0 0 8px rgba(253, 203, 22, 0.6));
          }
          50% {
            filter: drop-shadow(0 0 20px rgba(253, 203, 22, 0.9));
          }
        }

        .moving-border-btn {
          position: relative;
          display: inline-block;
          text-decoration: none;
          animation: glow-pulse 2s ease-in-out infinite;
        }

        .moving-border-btn__inner {
          position: relative;
          display: inline-block;
          padding: 16px 40px;
          font-size: 16px;
          font-weight: 700;
          color: #000;
          background: linear-gradient(135deg, #fdcb16 0%, #ffd700 100%);
          border-radius: 50px;
          text-decoration: none;
          cursor: pointer;
          transition: all 0.3s ease;
          z-index: 2;
          border: none;
          letter-spacing: 0.5px;
        }

        .moving-border-btn__inner:hover {
          transform: scale(1.05);
          background: linear-gradient(135deg, #ffd700 0%, #fdcb16 100%);
        }

        .moving-border-btn__svg {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: calc(100% + 16px);
          height: calc(100% + 16px);
          pointer-events: none;
        }

        .moving-border-btn__border-outer {
          fill: none;
          stroke: #2563eb;
          stroke-width: 3;
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: rotate-border 3s linear infinite;
          rx: 60;
        }

        .moving-border-btn__border-middle {
          fill: none;
          stroke: #3b82f6;
          stroke-width: 2;
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: rotate-border 4s linear infinite reverse;
          rx: 55;
        }

        .moving-border-btn__border-bg {
          fill: #1e40af;
          rx: 58;
          opacity: 0.3;
        }
      `}</style>

      <a 
        href={href}
        onClick={handleClick}
        className="moving-border-btn"
      >
        <svg className="moving-border-btn__svg" xmlns="http://www.w3.org/2000/svg">
          <rect 
            className="moving-border-btn__border-bg"
            x="2" 
            y="2" 
            width="calc(100% - 4px)" 
            height="calc(100% - 4px)"
          />
          <rect 
            className="moving-border-btn__border-outer"
            x="2" 
            y="2" 
            width="calc(100% - 4px)" 
            height="calc(100% - 4px)"
          />
          <rect 
            className="moving-border-btn__border-middle"
            x="4" 
            y="4" 
            width="calc(100% - 8px)" 
            height="calc(100% - 8px)"
          />
        </svg>
        <span className="moving-border-btn__inner">
          {text}
        </span>
      </a>
    </>
  );
};

// Demo Component
const Demo = () => {
  const handleDemoClick = () => {
    alert('Free Demo Requested! 🎉');
  };

  return (
    <div style={{ 
      padding: '80px 20px',
      textAlign: 'center',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '50px'
    }}>
      <div style={{ maxWidth: '900px' }}>
        <h1 style={{ 
          color: '#fff', 
          fontSize: '42px',
          fontWeight: '800',
          marginBottom: '20px',
          lineHeight: '1.3',
          textShadow: '0 4px 20px rgba(0,0,0,0.5)'
        }}>
          Drive your Business & Boost your Customer Experience
        </h1>
        
        <p style={{
          color: '#94a3b8',
          fontSize: '20px',
          marginBottom: '40px',
          fontWeight: '500'
        }}>
          with a next-gen calling solution!
        </p>
        
        <MovingBorderButton 
          text="Connect for your free demo now!"
          onClick={handleDemoClick}
        />
      </div>

      <div style={{
        marginTop: '60px',
        padding: '40px',
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '16px',
        maxWidth: '700px',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.1)'
      }}>
        <h3 style={{ 
          color: '#fdcb16', 
          marginBottom: '25px',
          fontSize: '24px',
          fontWeight: '700'
        }}>
          ✨ Features
        </h3>
        <ul style={{
          color: '#e2e8f0',
          textAlign: 'left',
          fontSize: '16px',
          lineHeight: '1.8',
          listStyle: 'none',
          padding: 0
        }}>
          <li>🔄 Continuously moving animated borders</li>
          <li>💫 Glowing pulse effect</li>
          <li>🎨 Gradient yellow button</li>
          <li>⚡ Smooth hover animations</li>
          <li>📱 Fully responsive</li>
        </ul>

        <div style={{ marginTop: '30px' }}>
          <h4 style={{ color: '#fdcb16', marginBottom: '15px' }}>Usage:</h4>
          <pre style={{ 
            background: '#0f172a', 
            color: '#e2e8f0',
            padding: '20px',
            borderRadius: '8px',
            textAlign: 'left',
            overflow: 'auto',
            border: '1px solid rgba(253, 203, 22, 0.2)'
          }}>
{`<MovingBorderButton 
  text="Your text here"
  href="/your-link"
  onClick={() => alert('Clicked!')}
/>`}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default Demo;