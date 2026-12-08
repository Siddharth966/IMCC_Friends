import React from "react";
import { Link, useParams } from "react-router-dom";
import Gallery from "../components/IndGallery";
import { indradhanuMedia, oracle, traditional } from "../config/data";

const IndradhanuGallery = () => {
  const { eventId } = useParams();

  const galleryData = {
    indradhanu: {
      title: "Indradhanu & Freshers Gallery",
      media: indradhanuMedia,
    },
    traditional: {
      title: "Traditional Day Gallery",
      media: traditional,
    },
    oracle: {
      title: "Oracle Yatra Gallery",
      media: oracle,
    },
  };

  const selectedGallery = galleryData[eventId];

  if (!selectedGallery) {
    return (
      <div className="min-h-screen bg-mesh-warm flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg text-center max-w-md">
          <h1 className="text-2xl font-extrabold text-slate-900 mb-2">
            Event Not Found
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            This memory album could not be found.
          </p>
          <Link
            to="/memories"
            className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-orange-500 to-emerald-500 text-white text-sm font-semibold shadow-md"
          >
            Back to Memories
          </Link>
        </div>
      </div>
    );
  }

  return (
    <Gallery title={selectedGallery.title} media={selectedGallery.media} />
  );
};

export default IndradhanuGallery;
