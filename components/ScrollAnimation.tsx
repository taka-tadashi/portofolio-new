"use client";

import { useEffect } from "react";
import { startAnimation } from "@/lib/animation";

export default function ScrollAnimation() {
  useEffect(() => startAnimation(), []);
  return null;
}
