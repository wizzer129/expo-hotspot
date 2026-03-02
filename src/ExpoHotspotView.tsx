import { requireNativeView } from 'expo';
import * as React from 'react';

import { ExpoHotspotViewProps } from './ExpoHotspot.types';

const NativeView: React.ComponentType<ExpoHotspotViewProps> =
  requireNativeView('ExpoHotspot');

export default function ExpoHotspotView(props: ExpoHotspotViewProps) {
  return <NativeView {...props} />;
}
