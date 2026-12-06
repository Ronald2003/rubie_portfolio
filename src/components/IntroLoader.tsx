import React from 'react';

interface IntroLoaderProps {
  ready: boolean;
}

export const IntroLoader: React.FC<IntroLoaderProps> = ({ ready }) => {
  return (
    <div className={`intro-loader ${ready ? 'done' : ''}`} aria-hidden={ready}>
      <div className="intro-loader__title">Rubie A. Quintin</div>
      <div className="intro-loader__sub">PCK 2 · Technology for Teaching &amp; Learning 1</div>
    </div>
  );
};
