"use client";

import { useEffect } from "react";
import { ExodeUICanvas, useExodeUI } from "exodeui";
import type { Kegiatan } from "../data/kegiatan";

// Jika keterangan selisih satu foto dari gambar di tengah, ubah menjadi 1.
const ROW_BASE = 1;

type Props = {
  photos: Kegiatan[];
  index: number;
  onSelect: (index: number) => void;
};

export default function KegiatanCanvas({ photos, index, onSelect }: Props) {
  const { engine, setEngine, updateInput, setInputBool } = useExodeUI();

  useEffect(() => {
    if (!engine) return;
    updateInput("Cover Flow Image URLs", photos.map((p) => p.url));
    updateInput("Cover Flow Titles", photos.map((p) => p.judul));
    // Geser diatur oleh React agar gambar dan keterangan selalu sama.
    setInputBool("Cover Flow · Drag to scroll", false);
  }, [engine, photos]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (engine) updateInput("Cover Flow · Selected row", index + ROW_BASE);
  }, [engine, index]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <ExodeUICanvas
      src="/g-cover-flow.exode"
      fit="Contain"
      alignment="Center"
      onReady={setEngine}
      onComponentChange={(e) => {
        if (e.eventType === "onItemClick") onSelect(e.value.index);
      }}
      style={{ width: "100%", height: "100%" }}
    />
  );
}