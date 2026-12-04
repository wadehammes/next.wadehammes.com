import { draftMode } from "next/headers";
import { PreviewModeOverlay } from "src/components/PreviewModeOverlay/PreviewModeOverlay.component";

export const PreviewModeOverlayGate = async () => {
  const isPreview = (await draftMode()).isEnabled;

  return isPreview ? <PreviewModeOverlay /> : null;
};
