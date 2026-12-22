import { Composition } from "remotion";

import { HeaderClip } from "./composition/HeaderClip";

/**
 * The compositions of the project. The clip of the header is the only one, and it is
 * rendered at build time into an artifact of the repository.
 */
export function RemotionRoot() {
  return (
    <Composition
      id="LandingHeaderClip"
      component={HeaderClip}
      durationInFrames={150}
      fps={30}
      width={1280}
      height={720}
    />
  );
}
