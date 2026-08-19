
export class GameCore {
    private static readonly WIDTH = 1280;
    private static readonly HEIGHT = 720;
    private static readonly TICK_RATE = 120;
    private static readonly DT = 1 / 120;

    public state: {
        version: number;
        screen: 'title' | 'howto' | 'countdown' | 'playing' | 'paused' | 'matchover';
        mode: 'solo' | 'versus' | null;
        score: { p1: number; p2: number };
        winner: 'left' | 'right' | null;
        muted: boolean;
        paddles: {
            left: { cy: number; vy: number };
            right: { cy: number; vy: number };
        };
        ball: { x: number; y: number; vx: number; vy: number; speed: number; spin: number; held: boolean };
        simTime: number;
    };

    private autoStep = true;
    private seed = 0;
    private rngSeed = 0;

    constructor() {
        this.state = this.getInitialState();
    }

    private getInitialState() {
        return {
            version: 1,
            screen: 'title',
            mode: null,
            score: { p1: 0, p2: 0 },
            winner: null,
            muted: false,
            paddles: {
                left: { cy: 360, vy: 0 },
                right: { cy: 360, vy: 0 },
            },
            ball: { x: 640, y: 360, vx: 0, vy: 0, speed: 0, spin: 0, held: true },
            simTime: 0,
        };
    }

    private random() {
        this.rngSeed = (this.rngSeed * 16807) % 2147483647;
        return (this.rngSeed - 1) / 2147483646;
    }

    public reset(options?: { seed?: number }) {
        if (options?.seed !== undefined) {
            this.seed = options.seed;
            this.rngSeed = options.seed;
        }
        this.state = this.getInitialState();
        this.autoStep = false;
    }

    public setAutoStep(enabled: boolean) {
        this.autoStep = enabled;
    }

    public step(ticks: number) {
        if (ticks < 0 || !Number.isInteger(ticks)) {
            throw new Error("Ticks must be a non-negative integer");
        }
        this.autoStep = false;
        for (let i = 0; i < ticks; i++) {
            this.tick();
        }
    }

    private tick() {
        if (this.state.screen === 'playing' || this.state.screen === 'countdown') {
            this.updatePhysics();
        }
        this.state.simTime += GameCore.DT;
    }

    private updatePhysics() {
        // Physics implementation will go here
    }

    public snapshot() {
        return JSON.parse(JSON.stringify(this.state));
    }
}
