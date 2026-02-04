
import React from 'react';
import { Music, Phone, Bell, AlarmClock, MessageSquare } from 'lucide-react';
import { VolumeType, VolumeConfig } from './types';

export const VOLUME_CONFIGS: Record<VolumeType, VolumeConfig> = {
  [VolumeType.MEDIA]: {
    type: VolumeType.MEDIA,
    icon: <Music className="w-5 h-5" />,
    color: 'bg-blue-500'
  },
  [VolumeType.CALL]: {
    type: VolumeType.CALL,
    icon: <Phone className="w-5 h-5" />,
    color: 'bg-green-500'
  },
  [VolumeType.RING]: {
    type: VolumeType.RING,
    icon: <Bell className="w-5 h-5" />,
    color: 'bg-purple-500'
  },
  [VolumeType.ALARM]: {
    type: VolumeType.ALARM,
    icon: <AlarmClock className="w-5 h-5" />,
    color: 'bg-orange-500'
  },
  [VolumeType.NOTIFICATION]: {
    type: VolumeType.NOTIFICATION,
    icon: <MessageSquare className="w-5 h-5" />,
    color: 'bg-pink-500'
  }
};

export const AUTO_HIDE_TIMEOUT = 3000;
