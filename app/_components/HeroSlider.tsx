"use client";
import gymHero1 from "@/src/assets/gym-hero-1.jpg";

export function HeroSlider() {

    return (
        <section className="relative h-screen overflow-hidden">
            <div className="absolute inset-0">
                <div className="h-full bg-cover bg-center bg-no-repeat" style={{
                    backgroundImage: `url(${gymHero1.src})`,
                }}>
                    <div className="absolute inset-0 bg-black/50" />
                </div>
            </div>
        </section>
    )
}