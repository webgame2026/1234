
export enum VolumeType {
  MEDIA = 'Media',
  CALL = 'Call',
  RING = 'Ring',
  ALARM = 'Alarm',
  NOTIFICATION = 'Notification'
}

export enum SoundMode {
  RING = 'Ring',
  VIBRATE = 'Vibrate',
  SILENT = 'Silent'
}

export interface VolumeState {
  [VolumeType.MEDIA]: number;
  [VolumeType.CALL]: number;
  [VolumeType.RING]: number;
  [VolumeType.ALARM]: number;
  [VolumeType.NOTIFICATION]: number;
}

export interface VolumeConfig {
  type: VolumeType;
  icon: React.ReactNode;
  color: string;
}
