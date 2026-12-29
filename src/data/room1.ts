import type { Room } from '../game/types'

export const room1: Room = {
  width: 800,
  height: 600,
  floorY: 380,
  anchors: [
    { id: 'wall-1', surface: 'wall', size: 'small', x: 100, y: 160 },
    { id: 'wall-2', surface: 'wall', size: 'small', x: 270, y: 180 },
    { id: 'wall-3', surface: 'wall', size: 'small', x: 450, y: 140 },
    { id: 'wall-4', surface: 'wall', size: 'small', x: 640, y: 180 },

    { id: 'back-1', surface: 'floor', size: 'large', x: 110, y: 430 },
    { id: 'back-2', surface: 'floor', size: 'large', x: 290, y: 430 },
    { id: 'back-3', surface: 'floor', size: 'large', x: 520, y: 430 },
    { id: 'back-4', surface: 'floor', size: 'small', x: 700, y: 430 },

    { id: 'front-1', surface: 'floor', size: 'large', x: 150, y: 570 },
    { id: 'front-2', surface: 'floor', size: 'large', x: 400, y: 570 },
    { id: 'front-3', surface: 'floor', size: 'small', x: 580, y: 570 },
    { id: 'front-4', surface: 'floor', size: 'small', x: 680, y: 570 },
    { id: 'front-5', surface: 'floor', size: 'small', x: 750, y: 570 },
  ],
  items: [
    { id: 'painting', name: 'Painting', surface: 'wall', size: 'small', width: 100, height: 70, anchorId: 'wall-2', movable: true },
    { id: 'clock', name: 'Clock', surface: 'wall', size: 'small', width: 60, height: 60, anchorId: 'wall-3', movable: true },
    { id: 'wardrobe', name: 'Wardrobe', surface: 'floor', size: 'large', width: 110, height: 200, anchorId: 'back-1', movable: true },
    { id: 'bed', name: 'Bed', surface: 'floor', size: 'large', width: 200, height: 90, anchorId: 'back-2', movable: true },
    { id: 'pot', name: 'Flower pot', surface: 'floor', size: 'small', width: 40, height: 60, anchorId: 'back-4', movable: true },
    { id: 'table', name: 'Table', surface: 'floor', size: 'large', width: 140, height: 80, anchorId: 'front-1', movable: true },
    { id: 'chair', name: 'Chair', surface: 'floor', size: 'small', width: 60, height: 90, anchorId: 'front-3', movable: true },
    { id: 'lamp', name: 'Lamp', surface: 'floor', size: 'small', width: 40, height: 130, anchorId: 'front-4', movable: true },
  ],
}