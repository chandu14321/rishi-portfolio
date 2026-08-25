/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  baseHair,
  faceCutout,
  leftEarCutout,
  rightEarCutout,
  leftEarLines,
  rightEarLines,
  rightEyebrow,
  leftEyeOutline,
  leftPupil,
  rightEyeOutline,
  rightPupil,
  nose,
  mustache,
  hairHighlights,
} from './portraitData';

interface PortraitPathsProps {
  leftEyeRef?: React.RefObject<SVGGElement | null>;
  rightEyeRef?: React.RefObject<SVGGElement | null>;
  leftPupilRef?: React.RefObject<SVGPathElement | null>;
  rightPupilRef?: React.RefObject<SVGPathElement | null>;
}

export const FaceCutoutPath: React.FC = () => (
  <>
    <path d={faceCutout} fill="black" />
    <path d={leftEarCutout} fill="black" />
    <path d={rightEarCutout} fill="black" />
  </>
);

export const PortraitHairMask: React.FC = () => (
  <mask id="portrait-hair-mask">
    <rect
      x="0"
      y="0"
      width="1254"
      height="1254"
      fill="white"
    />

    <FaceCutoutPath />

    {hairHighlights.map((path, idx) => (
      <path key={idx} d={path} fill="black" />
    ))}
  </mask>
);

export const PortraitPaths: React.FC<PortraitPathsProps> = ({
  leftEyeRef,
  rightEyeRef,
  leftPupilRef,
  rightPupilRef,
}) => {
  return (
    <g id="rishi-portrait-svg-composition">
      {/* Base Hair & Head Silhouette with transparent cutouts for face & highlights */}
      <g mask="url(#portrait-hair-mask)">
        <path d={baseHair} fill="#D9D9D9" />
      </g>

      {/* Ear details */}
      <path d={leftEarLines} fill="#D9D9D9" />
      <path d={rightEarLines} fill="#D9D9D9" />

      {/* Right Eyebrow (Left Eyebrow is integrated into baseHair) */}
      <path d={rightEyebrow} fill="#D9D9D9" />

      {/* Nose */}
      <path d={nose} fill="#D9D9D9" />

      {/* Mustache */}
      <path d={mustache} fill="#D9D9D9" />

      {/* Left Eye with animated ref */}
      <g ref={leftEyeRef as React.Ref<SVGGElement>} id="left-eye-animated-group">
        <path d={leftEyeOutline} fill="#D9D9D9" fillRule="evenodd" />
        <path ref={leftPupilRef} d={leftPupil} fill="#D9D9D9" />
      </g>

      {/* Right Eye with animated ref */}
      <g ref={rightEyeRef as React.Ref<SVGGElement>} id="right-eye-animated-group">
        <path d={rightEyeOutline} fill="#D9D9D9" fillRule="evenodd" />
        <path ref={rightPupilRef} d={rightPupil} fill="#D9D9D9" />
      </g>
    </g>
  );
};
