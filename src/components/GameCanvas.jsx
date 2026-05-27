import { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import BootScene from '../scenes/BootScene.js';
import BattleScene from '../scenes/BattleScene.js';
import MenuScene from '../scenes/MenuScene.js';
import UIScene from '../scenes/UIScene.js';

export default function GameCanvas() {
  const hostRef = useRef(null);
  const gameRef = useRef(null);

  useEffect(() => {
    if (!hostRef.current || gameRef.current) return undefined;

    gameRef.current = new Phaser.Game({
      type: Phaser.AUTO,
      parent: hostRef.current,
      width: 960,
      height: 620,
      backgroundColor: '#173743',
      scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      render: {
        pixelArt: true,
        antialias: false,
      },
      scene: [BootScene, MenuScene, BattleScene, UIScene],
    });

    return () => {
      gameRef.current?.destroy(true);
      gameRef.current = null;
    };
  }, []);

  return <div className="h-full min-h-[420px] w-full" id="phaser-root" ref={hostRef} />;
}
