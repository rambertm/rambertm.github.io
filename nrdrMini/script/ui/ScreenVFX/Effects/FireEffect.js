import ParticleSystem from "../Core/ParticleSystem.js";

class FireEffect {
    static PARTICLE_SPAWN_INTERVAL = 0.08;
    static MAX_PARTICLES = 30;
    static FRAME_INTERVAL = 0.04;

    constructor(options = {}) {
        this.width = options.width ?? 0;
        this.height = options.height ?? 0;

        this.x = (options.x ?? 0.5) * this.width;
        this.y = (options.y ?? 0.5) * this.height;

        this.size = options.size ?? 64;

        this.spriteSheet = options.spriteSheet;

        this.frameWidth = 64;
        this.frameHeight = 64;

        this.columns = 10;
        this.rows = 6;
        this.totalFrames = 60;

        this.elapsedTime = 0;
        this.spawnTimer = 0;

        this.particleSystem = new ParticleSystem();
    }

    CreateParticle() {
        return {
            x: this.x + (Math.random() - 0.5) * 120,
            y: this.y + 100,
            size: this.size * (0.75 + Math.random() * 0.5),

            life: 1,

            speed: 60 + Math.random() * 60,

            //frameIndex: Math.floor(Math.random() * this.totalFrames),
            frameIndex: 0,
            frameTimer: 0,

            Update(deltaTime) {
                this.y -= this.speed * deltaTime;
                this.life -= deltaTime * 0.8;

                this.frameTimer += deltaTime;

                while (this.frameTimer >= 0.04) {
                    this.frameTimer -= 0.04;
                    this.frameIndex++;

                    if (this.frameIndex >= 60) {
                        this.frameIndex = 0;
                    }
                }
            },

            IsDead() {
                return this.life <= 0;
            },
        };
    }

    SpawnParticles(deltaTime) {
        this.spawnTimer += deltaTime;

        while (this.spawnTimer >= FireEffect.PARTICLE_SPAWN_INTERVAL) {
            this.spawnTimer -= FireEffect.PARTICLE_SPAWN_INTERVAL;

            if (this.particleSystem.Count < FireEffect.MAX_PARTICLES) {
                this.particleSystem.AddParticle(this.CreateParticle());
            }
        }
    }

    Update(deltaTime) {
        this.elapsedTime += deltaTime;

        this.SpawnParticles(deltaTime);
        this.particleSystem.Update(deltaTime);
    }

    DrawParticle(ctx, particle) {
        if (!this.spriteSheet?.complete || this.spriteSheet.naturalWidth === 0) {
            return;
        }

        const column = particle.frameIndex % this.columns;
        const row = Math.floor(particle.frameIndex / this.columns);

        const sourceX = column * this.frameWidth;
        const sourceY = row * this.frameHeight;

        const halfSize = particle.size / 2;

        ctx.save();

        ctx.globalAlpha = Math.max(0, particle.life);

        ctx.drawImage(
            this.spriteSheet,
            sourceX,
            sourceY,
            this.frameWidth,
            this.frameHeight,
            particle.x - halfSize,
            particle.y - halfSize,
            particle.size,
            particle.size
        );

        ctx.restore();
    }

    Draw(ctx) {
        for (const particle of this.particleSystem.GetParticles()) {
            this.DrawParticle(ctx, particle);
        }
    }

    Destroy() {
        this.particleSystem.Clear();
    }
}

export default FireEffect;