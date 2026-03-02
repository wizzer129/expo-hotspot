import { registerWebModule, NativeModule } from 'expo';

import { ExpoHotspotModuleEvents } from './ExpoHotspot.types';

class ExpoHotspotModule extends NativeModule<ExpoHotspotModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
}

export default registerWebModule(ExpoHotspotModule, 'ExpoHotspotModule');
