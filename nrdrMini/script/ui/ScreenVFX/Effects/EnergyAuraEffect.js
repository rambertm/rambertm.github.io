import ParticleSystem from "../Core/ParticleSystem.js";

class EnergyAuraEffect {
    static PARTICLE_SPAWN_INTERVAL = 0.1;
    static MAX_PARTICLES = 20;

    constructor(options = {}) {
        this.width = options.width ?? 0;
        this.height = options.height ?? 0;

        this.x = options.x;
        this.y = options.y;

        this.alpha = 1;
        this.fadeOutDuration = options.fadeOut ?? 0;
        this.isFadingOut = false;

        this.elapsedTime = 0;
        this.spawnTimer = 0;

        this.particleSystem = new ParticleSystem();

        if (this.x == null || this.y == null) {
            throw new Error("FireEffect: x and y are required.");
        }
    }

    CreateParticle() {
        return {
            x: this.x + (Math.random() - 0.5) * 15,
            y: this.y + (Math.random() - 0.5) * 15,
            
            life: 1,
            speed: 30 + Math.random() * 50,

            amplitude: 15 + Math.random() * 20,
            frequency: 2 + Math.random() * 3,
            phase: Math.random() * Math.PI * 2,

            size: 8 + Math.random() * 2,

            Update(deltaTime) {
                this.y -= this.speed * deltaTime;
                this.life -= deltaTime * 1.2;
            },

            IsDead() {
                return this.life <= 0;
            },
        };
    }

    SpawnParticles(deltaTime) {
        if (this.isFadingOut) return;

        this.spawnTimer += deltaTime;

        while (this.spawnTimer >= EnergyAuraEffect.PARTICLE_SPAWN_INTERVAL) {
            this.spawnTimer -= EnergyAuraEffect.PARTICLE_SPAWN_INTERVAL;

            if (this.particleSystem.Count < EnergyAuraEffect.MAX_PARTICLES) {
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
        const sway = Math.sin(
            this.elapsedTime * particle.frequency + particle.phase
        ) * particle.amplitude;

        const x = particle.x + sway;

        ctx.save();

        ctx.globalAlpha = Math.max(0, particle.life) * this.alpha;

        ctx.fillStyle = "#ff9d00";
        ctx.shadowColor = "#ff6500";
        ctx.shadowBlur = 20;

        ctx.beginPath();

        ctx.ellipse(
            x,
            particle.y,
            particle.size * 0.55,
            particle.size,
            0,
            0,
            Math.PI * 2
        );

        ctx.fill();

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

export default EnergyAuraEffect;