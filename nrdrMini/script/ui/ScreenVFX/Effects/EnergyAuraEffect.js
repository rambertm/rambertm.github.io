import ParticleSystem from "../Core/ParticleSystem.js";

class EnergyAuraEffect {
    static PARTICLE_SPAWN_INTERVAL = 0.05;
    static MAX_PARTICLES = 60;

    constructor(options = {}) {
        this.width = options.width ?? 0;
        this.height = options.height ?? 0;

        this.x = (options.x ?? 0.5) * this.width;
        this.y = (options.y ?? 0.5) * this.height;

        this.elapsedTime = 0;
        this.spawnTimer = 0;

        this.particleSystem = new ParticleSystem();
    }

    CreateParticle() {
        return {
            x: this.x + (Math.random() - 0.5) * 100,
            y: this.y + 150,
            
            life: 1,
            speed: 80 + Math.random() * 100,

            amplitude: 15 + Math.random() * 30,
            frequency: 2 + Math.random() * 3,
            phase: Math.random() * Math.PI * 2,

            size: 8 + Math.random() * 12,

            Update(deltaTime) {
                this.y -= this.speed * deltaTime;
                this.life -= deltaTime * 0.7;
            },

            IsDead() {
                return this.life <= 0;
            },
        };
    }

    SpawnParticles(deltaTime) {
        this.spawnTimer += deltaTime;

        while (this.spawnTimer >= EnergyAuraEffect.PARTICLE_SPAWN_INTERVAL) {
            this.spawnTimer -= EnergyAuraEffect.PARTICLE_SPAWN_INTERVAL;

            if (this.particleSystem.Count < EnergyAuraEffect.MAX_PARTICLES) {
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
        const sway = Math.sin(
            this.elapsedTime * particle.frequency + particle.phase
        ) * particle.amplitude;

        const x = particle.x + sway;

        ctx.save();

        ctx.globalAlpha = Math.max(0, particle.life);

        ctx.fillStyle = "#ff9d00";
        ctx.shadowColor = "#ff6500";
        ctx.shadowBlur = 20;

        ctx.beginPath();

        ctx.ellipse(
            x,
            particle.y,
            particle.size * 0.35,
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