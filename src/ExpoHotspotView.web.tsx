import * as React from 'react';

import { ExpoHotspotViewProps } from './ExpoHotspot.types';

export default function ExpoHotspotView(props: ExpoHotspotViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
