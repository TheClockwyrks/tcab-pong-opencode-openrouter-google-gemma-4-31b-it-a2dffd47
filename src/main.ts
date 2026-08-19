
import { GameCore } from './core';

const canvas = document.getElementById('gameCanvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;

const core = new GameCore();

function resize() {
    const windowRatio = window.innerWidth / window.innerHeight;
    const gameRatio = 1280 / 720;

    if (windowRatio > gameRatio) {
        canvas.height = window.innerHeight;
        canvas.width = window.innerHeight * gameRatio;
    } else {
        canvas.width = window.innerWidth;
        canvas.height = window.innerWidth / gameRatio;
    }
}

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw background
    ctx.fillStyle = '#0b0e14';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // We need to scale the 1280x720 internal space to the actual canvas size
    const scale = canvas.width / 1280;
    ctx.save();
    ctx.scale(scale, scale);

    // Basic render of core state (placeholder)
    const state = core.snapshot();
    
    // Center net
    ctx.strokeStyle = '#243044';
    ctx.setLineDash([10, 10]);
    ctx.beginPath();
    ctx.moveTo(640, 0);
    ctx.lineTo(640, 720);
    ctx.stroke();
    ctx.setLineDash([]);

    if (state.screen === 'title') {
        ctx.fillStyle = '#e6edf3';
        ctx.font = '60px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('CAROM', 640, 300);
        ctx.font = '30px monospace';
        ctx.fillText('NEON PADDLE DUEL', 640, 350);
    }

    ctx.restore();
    requestAnimationFrame(render);
}

window.addEventListener('resize', resize);
resize();
render();

// Attach to window for instrumentation
(window as any).__carom = {
    version: 1,
    reset: (opts: any) => core.reset(opts),
    step: (ticks: number) => core.step(ticks),
    setAutoStep: (enabled: boolean) => core.setAutoStep(enabled),
    snapshot: () => core.snapshot(),
};
