import { useEffect, useRef } from "react";

export default function AnimatedBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", {
      alpha: false,
    });

    let animationId;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // ------------------------------------------------------------
    // CONFIGURATION
    // ------------------------------------------------------------

    const GRID_SIZE = 70;
    const PARTICLE_COUNT = 45;

    // ------------------------------------------------------------
    // PARTICLES
    // Very subtle floating points
    // ------------------------------------------------------------

    const particles = Array.from(
      { length: PARTICLE_COUNT },
      () => ({
        x: Math.random(),
        y: Math.random(),
        size: 0.5 + Math.random() * 0.8,
        speedX: (Math.random() - 0.5) * 0.00008,
        speedY: (Math.random() - 0.5) * 0.00006,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: 0.003 + Math.random() * 0.004,
      })
    );

    // ------------------------------------------------------------
    // RESIZE
    // ------------------------------------------------------------

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    window.addEventListener("resize", resize);

    // ------------------------------------------------------------
    // DRAW GRID
    // ------------------------------------------------------------

    const drawGrid = () => {
      const offsetX = 0;
      const offsetY = 0;

      ctx.save();

      ctx.strokeStyle = "rgba(255, 255, 255, 0.025)";
      ctx.lineWidth = 1;

      // Vertical lines
      for (
        let x = offsetX;
        x <= width;
        x += GRID_SIZE
      ) {
        ctx.beginPath();
        ctx.moveTo(Math.round(x) + 0.5, 0);
        ctx.lineTo(Math.round(x) + 0.5, height);
        ctx.stroke();
      }

      // Horizontal lines
      for (
        let y = offsetY;
        y <= height;
        y += GRID_SIZE
      ) {
        ctx.beginPath();
        ctx.moveTo(0, Math.round(y) + 0.5);
        ctx.lineTo(width, Math.round(y) + 0.5);
        ctx.stroke();
      }

      ctx.restore();
    };

    // ------------------------------------------------------------
    // RADIAL LIGHT
    // ------------------------------------------------------------

    const drawAmbientLight = () => {
      // Main subtle blue glow
      const glow = ctx.createRadialGradient(
        width * 0.72,
        height * 0.18,
        0,
        width * 0.72,
        height * 0.18,
        Math.min(width, height) * 0.65
      );

      glow.addColorStop(
        0,
        "rgba(91, 124, 255, 0.075)"
      );

      glow.addColorStop(
        0.35,
        "rgba(91, 124, 255, 0.035)"
      );

      glow.addColorStop(
        1,
        "rgba(91, 124, 255, 0)"
      );

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Secondary ambient glow
      const secondary = ctx.createRadialGradient(
        width * 0.15,
        height * 0.72,
        0,
        width * 0.15,
        height * 0.72,
        Math.min(width, height) * 0.5
      );

      secondary.addColorStop(
        0,
        "rgba(108, 140, 255, 0.035)"
      );

      secondary.addColorStop(
        1,
        "rgba(108, 140, 255, 0)"
      );

      ctx.fillStyle = secondary;
      ctx.fillRect(0, 0, width, height);
    };

    // ------------------------------------------------------------
    // CENTER RADIAL FOCUS
    // Gives the page depth without looking futuristic
    // ------------------------------------------------------------

    const drawCenterFocus = () => {
      const centerX = width * 0.5;
      const centerY = height * 0.35;

      const gradient = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        Math.max(width, height) * 0.65
      );

      gradient.addColorStop(
        0,
        "rgba(255, 255, 255, 0.012)"
      );

      gradient.addColorStop(
        0.45,
        "rgba(255, 255, 255, 0.006)"
      );

      gradient.addColorStop(
        1,
        "rgba(255, 255, 255, 0)"
      );

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    };

    // ------------------------------------------------------------
    // PARTICLES
    // ------------------------------------------------------------

    const drawParticles = () => {
      particles.forEach((particle) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        particle.phase += particle.phaseSpeed;

        // Wrap around screen
        if (particle.x < -0.02) particle.x = 1.02;
        if (particle.x > 1.02) particle.x = -0.02;

        if (particle.y < -0.02) particle.y = 1.02;
        if (particle.y > 1.02) particle.y = -0.02;

        const x = particle.x * width;
        const y = particle.y * height;

        // Very subtle breathing effect
        const alpha =
          0.10 +
          (Math.sin(particle.phase) * 0.5 + 0.5) *
          0.14;

        ctx.beginPath();

        ctx.fillStyle = `rgba(150, 170, 220, ${alpha})`;

        ctx.arc(
          x,
          y,
          particle.size,
          0,
          Math.PI * 2
        );

        ctx.fill();
      });
    };

    // ------------------------------------------------------------
    // HORIZONTAL ACCENT LINE
    // Extremely subtle technical detail
    // ------------------------------------------------------------

    const drawAccentLine = (time) => {
      const y = height * 0.52;

      const movement =
        ((time * 0.015) % (width + 300)) - 150;

      const gradient = ctx.createLinearGradient(
        movement - 180,
        y,
        movement + 180,
        y
      );

      gradient.addColorStop(
        0,
        "rgba(108, 140, 255, 0)"
      );

      gradient.addColorStop(
        0.5,
        "rgba(108, 140, 255, 0.025)"
      );

      gradient.addColorStop(
        1,
        "rgba(108, 140, 255, 0)"
      );

      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1;

      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    };

    // ------------------------------------------------------------
    // VIGNETTE
    // ------------------------------------------------------------

    const drawVignette = () => {
      const gradient = ctx.createRadialGradient(
        width / 2,
        height / 2,
        height * 0.2,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.8
      );

      gradient.addColorStop(
        0,
        "rgba(7, 8, 9, 0)"
      );

      gradient.addColorStop(
        0.65,
        "rgba(7, 8, 9, 0.04)"
      );

      gradient.addColorStop(
        1,
        "rgba(7, 8, 9, 0.35)"
      );

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
    };

    // ------------------------------------------------------------
    // MAIN ANIMATION
    // ------------------------------------------------------------

    const draw = (time = 0) => {
      // Obsidian base
      ctx.fillStyle = "#070809";
      ctx.fillRect(0, 0, width, height);

      // Ambient lighting
      drawAmbientLight();

      // Technical grid
      drawGrid();

      // Center depth
      drawCenterFocus();

      // Floating particles
      drawParticles();

      // Very subtle animated line
      drawAccentLine(time);

      // Edge vignette
      drawVignette();

      animationId = requestAnimationFrame(draw);
    };

    draw();

    // ------------------------------------------------------------
    // CLEANUP
    // ------------------------------------------------------------

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
        zIndex: -10,
        pointerEvents: "none",
      }}
    />
  );
}