class ParticleSystem {
    constructor() {
        this.particles = [];
    }

    AddParticle(particle) {
        if (!particle) return;

        this.particles.push(particle);
    }

    RemoveParticle(particle) {
        const index = this.particles.indexOf(particle);

        if (index === -1) return;

        this.particles.splice(index, 1);
    }

    Update(deltaTime) {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const particle = this.particles[i];

            particle.Update?.(deltaTime);

            if (particle.IsDead?.()) {
                this.particles.splice(i, 1);
            }
        }
    }

    Clear() {
        this.particles.length = 0;
    }

    GetParticles() {
        return this.particles;
    }

    get Count() {
        return this.particles.length;
    }
}

export default ParticleSystem;