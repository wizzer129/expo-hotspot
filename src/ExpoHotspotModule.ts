import { NativeModule, requireNativeModule } from 'expo';

import { ExpoHotspotModuleEvents } from './ExpoHotspot.types';

declare class ExpoHotspotModule extends NativeModule<ExpoHotspotModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<ExpoHotspotModule>('ExpoHotspot');
