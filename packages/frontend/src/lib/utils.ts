import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { renderToString } from "react-dom/server";
import type { ReactNode } from "react";
import { stringify } from "querystring";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export async function svgToImage(element: ReactNode): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const svgBlob = new Blob([renderToString(element)], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = reject;
    img.src = url;
  });
}

export async function fetchJson<T>(
  url: string,
  method: string,
  body?: RequestInit["body"],
  headers?: Headers
): Promise<T> {
  // if body is provided, ensure headers include content-type application/json
  if (body) {
    if (!headers) headers = new Headers();
    if (!headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }
  }

  const res = await fetch(url, {
    method: method,
    body: body,
    headers: headers,
  });

  if (!res.ok) throw new Error(`Failed to fetch ${url}`);
  return res.json();
}

export function headingToDirection(heading: number): string {
  const directions = [
    "N",
    "NNE",
    "NE",
    "ENE",
    "E",
    "ESE",
    "SE",
    "SSE",
    "S",
    "SSW",
    "SW",
    "WSW",
    "W",
    "WNW",
    "NW",
    "NNW",
  ];

  const index = Math.round((heading % 360) / 22.5) % 16;
  return directions[index];
}
