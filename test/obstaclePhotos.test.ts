import { describe, expect, it } from 'vitest';
import { cameraStatusFromReply, cameraStatusWithObstaclePhotos, obstaclePhotosOn } from '../shared/camera.js';

describe('obstacle photos', () => {
  it('reads bit 10 of camera_status', () => {
    expect(obstaclePhotosOn(8613)).toBe(false);
    expect(obstaclePhotosOn(11681)).toBe(true);
  });

  it('sets the photo and photo-privacy bits together and sends the robot-owned remote viewing bit clear', () => {
    // What a Qrevo EdgeT (a197) accepted, from 8613.
    expect(cameraStatusWithObstaclePhotos(8613, true)).toBe(11681);
  });

  it('turning photos off keeps the privacy agreement', () => {
    expect(cameraStatusWithObstaclePhotos(11685, false)).toBe(10657);
  });

  it('sends nothing when the setting is already as asked, or the status is unusable', () => {
    expect(cameraStatusWithObstaclePhotos(11681, true)).toBeNull();
    expect(cameraStatusWithObstaclePhotos(8613, false)).toBeNull();
    expect(cameraStatusWithObstaclePhotos(-1, true)).toBeNull();
    expect(cameraStatusWithObstaclePhotos(1.5, true)).toBeNull();
  });

  it('reads the word from a get_camera_status answer', () => {
    expect(cameraStatusFromReply([8613])).toBe(8613);
    expect(cameraStatusFromReply(8613)).toBe(8613);
    expect(cameraStatusFromReply(['ok'])).toBeNull();
    expect(cameraStatusFromReply([])).toBeNull();
  });
});
