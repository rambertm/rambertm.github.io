import ParticleSystem from "../Core/ParticleSystem.js";

class FireEffect {
    static PARTICLE_SPAWN_INTERVAL = 0.12;
    static MAX_PARTICLES = 20;
    static FRAME_INTERVAL = 0.04;

    constructor(options = {}) {
        this.width = options.width ?? 0;
        this.height = options.height ?? 0;

        this.x = options.x;
        this.y = options.y;

        this.size = options.size ?? 64;
        this.alpha = options.alpha ?? 1;
        this.fadeOutDuration = options.fadeOut ?? 0;
        this.isFadingOut = false;

        this.spriteSheet = options.spriteSheet;

        this.frameWidth = 64;
        this.frameHeight = 64;

        this.columns = 10;
        this.rows = 6;
        this.totalFrames = 60;

        this.elapsedTime = 0;
        this.spawnTimer = 0;

        this.particleSystem = new ParticleSystem();

        if (this.x == null || this.y == null) {
            throw new Error("FireEffect: x and y are required.");
        }
    }

    CreateParticle() {
        return {
            x: this.x + (Math.random() - 0.5) * 20,
            y: this.y + (Math.random() - 0.5) * 20,
            size: this.size * (0.75 + Math.random() * 0.5),

            life: 1,

            speed: 60 + Math.random() * 60,

            frameIndex: Math.floor(Math.random() * this.totalFrames),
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
        if (this.isFadingOut) return;

        this.spawnTimer += deltaTime;

        while (this.spawnTimer >= FireEffect.PARTICLE_SPAWN_INTERVAL) {
            this.spawnTimer -= FireEffect.PARTICLE_SPAWN_INTERVAL;

            if (this.particleSystem.Count < FireEffect.MAX_PARTICLES) {
                this.particleSystem.AddParticle(this.CreateParticle());
            }
        }
    }

    StartFadeOut() {
        this.isFadingOut = true;
        this.fadeOutElapsed = 0;
    }

    Update(deltaTime) {
        this.elapsedTime += deltaTime;
        
        if (this.isFadingOut) {
            this.fadeOutElapsed += deltaTime;

            this.alpha = Math.max(
                0,
                1 - this.fadeOutElapsed / (this.fadeOutDuration / 1000)
            );
        }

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

        ctx.globalAlpha = Math.max(0, particle.life) * this.alpha;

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