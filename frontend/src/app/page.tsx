
"use client";

import { useState } from "react";

export default function Home() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (file) {
      if (preview) URL.revokeObjectURL(preview);

      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  }

  function handleReset() {
    if (preview) URL.revokeObjectURL(preview);
    setImage(null);
    setPreview(null);
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <h1 className="text-xl font-bold tracking-tight">
          🐕 DogBreed AI
        </h1>
        <span className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300">
          Powered by MobileNetV2
        </span>
      </nav>

      <section className="mx-auto max-w-4xl px-6 pb-20 pt-16 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
          AI Dog Breed Recognition
        </p>

        <h2 className="text-4xl font-bold leading-tight md:text-6xl">
          Discover Your Dog's
          <span className="block text-blue-400">Breed Identity</span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
          Upload a dog image and let our deep learning model identify its
          breed from 120 different dog breeds.
        </p>

        <div className="mt-12 rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl md:p-10">
          {!preview ? (
            <label className="flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-600 bg-slate-800/50 p-8 transition hover:border-blue-400 hover:bg-slate-800">
              <span className="mb-5 text-5xl">📸</span>
              <span className="text-xl font-semibold">
                Upload a dog image
              </span>
              <span className="mt-2 text-sm text-slate-400">
                Select a JPG, JPEG, or PNG image
              </span>
              <span className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-500">
                Choose Image
              </span>
              <input
                type="file"
                accept="image/png,image/jpeg"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          ) : (
            <div className="space-y-6">
              <div className="overflow-hidden rounded-2xl bg-slate-800">
                <img
                  src={preview}
                  alt="Uploaded dog"
                  className="mx-auto max-h-96 w-full object-contain"
                />
              </div>

              <p className="break-all text-sm text-slate-400">
                Selected image: {image?.name}
              </p>

              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={handleReset}
                  className="rounded-xl border border-slate-600 px-6 py-3 font-semibold transition hover:bg-slate-800"
                >
                  Remove Image
                </button>

                <button
                  disabled
                  className="cursor-not-allowed rounded-xl bg-blue-600 px-6 py-3 font-semibold opacity-60"
                >
                  Classification Coming Soon
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-2xl font-bold text-blue-400">120</p>
            <p className="mt-1 text-sm text-slate-400">Dog breeds</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-2xl font-bold text-blue-400">73.20%</p>
            <p className="mt-1 text-sm text-slate-400">Validation accuracy</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-2xl font-bold text-blue-400">AI</p>
            <p className="mt-1 text-sm text-slate-400">Deep learning model</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        DogBreed AI · Built with Next.js and TensorFlow
      </footer>
    </main>
  );
}
