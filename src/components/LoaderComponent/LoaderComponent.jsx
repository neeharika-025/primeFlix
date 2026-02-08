import React from "react";
import "./LoaderComponent.css";

const SkeletonCard = () => {
  return (
    <div className="skeleton-card">
      <div className="skeleton-poster"></div>
      <div className="skeleton-title"></div>
    </div>
  );
};

const LoaderComponent = ({ count = 12 }) => {
  return (
    <div className="skeleton-grid">
      {[...Array(count)].map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
};

export default LoaderComponent;
