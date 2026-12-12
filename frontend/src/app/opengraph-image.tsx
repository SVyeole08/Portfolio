import { renderSocialCard, socialImageSize } from "../lib/socialCard";

export const runtime = "nodejs";
export const alt = "Sarvadnya Yeole — Statistics Student | AI/ML Developer";
export const size = socialImageSize;
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return renderSocialCard();
}

