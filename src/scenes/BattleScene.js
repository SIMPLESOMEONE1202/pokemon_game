import Phaser from 'phaser';

const ARENA_TOP = 78;
const PLAYER_X = 245;
const ENEMY_X = 710;
const CREATURE_Y = 350;

function darken(hex, amount = 0.28) {
  const color = Phaser.Display.Color.HexStringToColor(hex);
  color.darken(Math.round(amount * 100));
  return color.color;
}

export default class BattleScene extends Phaser.Scene {
  constructor() {
    super('BattleScene');
    this.state = {
      screen: 'home',
      player: null,
      enemy: null,
      winner: null,
      lastAction: null,
    };
  }

  create() {
    this.createBackground();
    this.createCreatures();

    this.updateHandler = (event) => this.handleBattleUpdate(event.detail);
    window.addEventListener('battle:update', this.updateHandler);
  }

  shutdown() {
    window.removeEventListener('battle:update', this.updateHandler);
  }

  createBackground() {
    this.bg = this.add.graphics();
    this.arena = this.add.graphics();
    this.effects = this.add.graphics();
    this.title = this.add
      .text(42, 32, 'PokeBattle Arena', {
        fontFamily: 'Trebuchet MS, sans-serif',
        fontSize: '30px',
        fontStyle: 'bold',
        color: '#ffffff',
      })
      .setShadow(3, 3, '#10242f', 0, true, true);
    this.subtitle = this.add.text(44, 68, 'waiting for challengers', {
      fontFamily: 'Trebuchet MS, sans-serif',
      fontSize: '14px',
      color: '#d8f3dc',
    });

    this.drawBackground();
  }

  createCreatures() {
    this.playerGroup = this.add.container(PLAYER_X, CREATURE_Y);
    this.enemyGroup = this.add.container(ENEMY_X, CREATURE_Y - 92);
    this.playerShadow = this.add.ellipse(PLAYER_X, CREATURE_Y + 92, 210, 38, 0x10242f, 0.38);
    this.enemyShadow = this.add.ellipse(ENEMY_X, CREATURE_Y, 190, 34, 0x10242f, 0.34);
    this.playerLabel = this.add.text(PLAYER_X - 90, CREATURE_Y + 128, '', this.labelStyle());
    this.enemyLabel = this.add.text(ENEMY_X - 80, CREATURE_Y + 35, '', this.labelStyle());

    this.drawPlaceholder(this.playerGroup, '#2ec4b6', 'P');
    this.drawPlaceholder(this.enemyGroup, '#e71d36', 'E');

    this.tweens.add({
      targets: [this.playerGroup, this.enemyGroup],
      y: '+=10',
      duration: 860,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.inOut',
    });
  }

  drawBackground() {
    const { width, height } = this.scale;
    this.bg.clear();
    this.bg.fillGradientStyle(0x10242f, 0x10242f, 0x25615f, 0x2ec4b6, 1);
    this.bg.fillRect(0, 0, width, height);

    this.bg.fillStyle(0xf7f2dc, 0.1);
    for (let x = -80; x < width + 80; x += 96) {
      this.bg.fillRect(x, 0, 38, height);
    }

    this.arena.clear();
    this.arena.fillStyle(0xf7f2dc, 1);
    this.arena.fillEllipse(width / 2, ARENA_TOP + 355, Math.min(width * 0.82, 760), 260);
    this.arena.lineStyle(8, 0x142432, 0.3);
    this.arena.strokeEllipse(width / 2, ARENA_TOP + 355, Math.min(width * 0.82, 760), 260);
    this.arena.fillStyle(0xffbe0b, 0.2);
    this.arena.fillEllipse(width / 2, ARENA_TOP + 355, Math.min(width * 0.58, 530), 150);
    this.arena.lineStyle(4, 0x142432, 0.22);
    this.arena.lineBetween(width / 2 - 260, ARENA_TOP + 355, width / 2 + 260, ARENA_TOP + 355);
  }

  labelStyle() {
    return {
      fontFamily: 'Trebuchet MS, sans-serif',
      fontSize: '18px',
      fontStyle: 'bold',
      color: '#ffffff',
      backgroundColor: '#142432',
      padding: { x: 10, y: 6 },
    };
  }

  drawPlaceholder(group, color, letter) {
    group.removeAll(true);
    const body = this.add.graphics();
    const mainColor = Phaser.Display.Color.HexStringToColor(color).color;
    body.fillStyle(darken(color, 0.1), 1);
    body.fillRoundedRect(-82, -64, 164, 154, 18);
    body.fillStyle(mainColor, 1);
    body.fillRoundedRect(-70, -82, 140, 154, 20);
    body.fillStyle(0xffffff, 0.92);
    body.fillCircle(-30, -28, 15);
    body.fillCircle(30, -28, 15);
    body.fillStyle(0x142432, 1);
    body.fillCircle(-30, -28, 6);
    body.fillCircle(30, -28, 6);
    body.fillRoundedRect(-34, 24, 68, 12, 5);
    body.lineStyle(8, 0x142432, 0.38);
    body.strokeRoundedRect(-70, -82, 140, 154, 20);

    const mark = this.add.text(-18, 48, letter, {
      fontFamily: 'Trebuchet MS, sans-serif',
      fontSize: '36px',
      fontStyle: 'bold',
      color: '#ffffff',
    });

    group.add([body, mark]);
  }

  handleBattleUpdate(nextState) {
    const previousAction = this.state.lastAction;
    this.state = { ...this.state, ...nextState };

    if (nextState.player) {
      this.drawCreature(this.playerGroup, nextState.player, true);
      this.playerLabel.setText(`${nextState.player.name} · ${nextState.player.currentHp}/${nextState.player.maxHp}`);
    }

    if (nextState.enemy) {
      this.drawCreature(this.enemyGroup, nextState.enemy, false);
      this.enemyLabel.setText(`${nextState.enemy.name} · ${nextState.enemy.currentHp}/${nextState.enemy.maxHp}`);
    }

    if (!nextState.player && !nextState.enemy) {
      this.drawPlaceholder(this.playerGroup, '#2ec4b6', 'P');
      this.drawPlaceholder(this.enemyGroup, '#e71d36', 'E');
      this.playerLabel.setText('');
      this.enemyLabel.setText('');
    }

    this.subtitle.setText(this.subtitleText(nextState));

    if (nextState.lastAction && nextState.lastAction !== previousAction) {
      this.animateAction(nextState.lastAction);
    }

    if (nextState.winner) {
      this.animateEnd(nextState.winner);
    }
  }

  subtitleText(state) {
    if (state.screen === 'home') return 'waiting for challengers';
    if (state.screen === 'select') return 'choose your starter';
    if (state.screen === 'battle') return 'battle in progress';
    if (state.winner === 'player') return 'victory';
    if (state.winner === 'enemy') return 'defeat';
    return 'arena ready';
  }

  drawCreature(group, creature, isPlayer) {
    group.removeAll(true);
    const color = Phaser.Display.Color.HexStringToColor(creature.color).color;
    const accent = Phaser.Display.Color.HexStringToColor(creature.accent).color;
    const body = this.add.graphics();

    body.fillStyle(darken(creature.color, 0.2), 1);
    body.fillRoundedRect(-88, -54, 176, 136, 18);
    body.fillStyle(color, 1);

    if (creature.silhouette === 'flame') {
      body.fillTriangle(0, -128, -72, 30, 72, 30);
      body.fillRoundedRect(-58, -24, 116, 114, 18);
      body.fillStyle(accent, 1);
      body.fillTriangle(0, -82, -34, 24, 34, 24);
    } else if (creature.silhouette === 'drop') {
      body.fillCircle(0, 6, 72);
      body.fillTriangle(0, -120, -58, -12, 58, -12);
      body.fillStyle(accent, 0.95);
      body.fillCircle(-32, -12, 18);
    } else {
      body.fillEllipse(0, -18, 154, 116);
      body.fillRoundedRect(-48, -10, 96, 100, 18);
      body.fillStyle(accent, 0.95);
      body.fillEllipse(-36, -72, 70, 34);
      body.fillEllipse(36, -72, 70, 34);
    }

    body.fillStyle(0xffffff, 0.94);
    body.fillCircle(-34, -12, 14);
    body.fillCircle(34, -12, 14);
    body.fillStyle(0x142432, 1);
    body.fillCircle(-34, -12, 6);
    body.fillCircle(34, -12, 6);
    body.fillRoundedRect(-33, 36, 66, 10, 5);
    body.lineStyle(8, 0x142432, 0.35);
    body.strokeRoundedRect(-88, -54, 176, 136, 18);

    const badge = this.add.text(-56, 56, creature.type, {
      fontFamily: 'Trebuchet MS, sans-serif',
      fontSize: '15px',
      fontStyle: 'bold',
      color: '#142432',
      backgroundColor: '#f7f2dc',
      padding: { x: 8, y: 4 },
    });

    group.setScale(isPlayer ? 1.14 : 0.98);
    group.add([body, badge]);
  }

  animateAction(action) {
    const actor = action.actor === 'player' ? this.playerGroup : this.enemyGroup;
    const target = action.target === 'player' ? this.playerGroup : this.enemyGroup;
    const direction = action.actor === 'player' ? 1 : -1;

    if (action.healing > 0 || action.guard) {
      this.animateSupport(target, action.guard ? 0x80edff : 0xd9ed92);
      return;
    }

    this.tweens.add({
      targets: actor,
      x: actor.x + direction * 42,
      duration: 130,
      yoyo: true,
      ease: 'Quad.out',
    });

    if (!action.missed && action.damage > 0) {
      this.time.delayedCall(150, () => {
        this.flashTarget(target);
        this.spawnProjectile(actor.x, actor.y - 35, target.x, target.y - 40, action.move.type);
      });
    }
  }

  animateSupport(target, color) {
    const ring = this.add.circle(target.x, target.y - 20, 34, color, 0.24);
    ring.setStrokeStyle(6, color, 0.85);
    this.tweens.add({
      targets: ring,
      alpha: 0,
      scale: 2.6,
      duration: 580,
      ease: 'Sine.out',
      onComplete: () => ring.destroy(),
    });
  }

  flashTarget(target) {
    this.cameras.main.shake(120, 0.004);
    this.tweens.add({
      targets: target,
      alpha: 0.25,
      duration: 70,
      yoyo: true,
      repeat: 2,
    });
  }

  spawnProjectile(startX, startY, endX, endY, type) {
    const color = type === 'Fire' ? 0xff6b35 : type === 'Water' ? 0x2d9cdb : 0x43aa52;
    const orb = this.add.circle(startX, startY, 12, color, 1);
    orb.setStrokeStyle(4, 0xffffff, 0.75);
    this.tweens.add({
      targets: orb,
      x: endX,
      y: endY,
      scale: 1.6,
      duration: 260,
      ease: 'Quad.in',
      onComplete: () => {
        orb.destroy();
        this.impact(endX, endY, color);
      },
    });
  }

  impact(x, y, color) {
    for (let i = 0; i < 8; i += 1) {
      const shard = this.add.rectangle(x, y, 12, 12, color, 0.9);
      this.tweens.add({
        targets: shard,
        x: x + Phaser.Math.Between(-56, 56),
        y: y + Phaser.Math.Between(-42, 42),
        alpha: 0,
        angle: Phaser.Math.Between(-140, 140),
        duration: 360,
        ease: 'Sine.out',
        onComplete: () => shard.destroy(),
      });
    }
  }

  animateEnd(winner) {
    const victor = winner === 'player' ? this.playerGroup : this.enemyGroup;
    const loser = winner === 'player' ? this.enemyGroup : this.playerGroup;

    this.tweens.add({
      targets: victor,
      y: victor.y - 22,
      duration: 240,
      yoyo: true,
      repeat: 2,
      ease: 'Sine.out',
    });
    this.tweens.add({
      targets: loser,
      alpha: 0.35,
      angle: winner === 'player' ? 8 : -8,
      duration: 320,
    });
  }

  resize(gameSize) {
    this.cameras.resize(gameSize.width, gameSize.height);
    this.drawBackground();
  }
}
