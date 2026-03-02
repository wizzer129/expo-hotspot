// Reexport the native module. On web, it will be resolved to ExpoHotspotModule.web.ts
// and on native platforms to ExpoHotspotModule.ts
export { default } from './ExpoHotspotModule';
export { default as ExpoHotspotView } from './ExpoHotspotView';
export * from  './ExpoHotspot.types';
